import { useState, useRef, useEffect, useCallback } from 'react'
import { sendMessage, sendVoiceMessage, type ChatMessage } from '../services/aiApi'

// ── Types ──────────────────────────────────────────────────────
interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  audioBase64?: string
  audioMimeType?: string
  timestamp: Date
  isLoading?: boolean
}

// ── Helpers ────────────────────────────────────────────────────
const genId = () => Math.random().toString(36).slice(2)

const formatTime = (d: Date) =>
  d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })

function playAudio(base64: string, mime: string) {
  const audio = new Audio(`data:${mime};base64,${base64}`)
  audio.play().catch(() => {})
}

// ── Waveform (animée quand l'IA parle) ──────────────────────────
function WaveformBars({ active }: { active: boolean }) {
  return (
    <div className={`flex items-end gap-[3px] h-5 transition-opacity duration-300 ${active ? 'opacity-100' : 'opacity-30'}`}>
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className={`w-[3px] bg-green-400 rounded-full ${active ? 'wave-bar' : ''}`}
          style={{ height: active ? undefined : '4px', minHeight: '4px', maxHeight: '20px' }}
        />
      ))}
    </div>
  )
}

// ── Typing indicator ─────────────────────────────────────────────
function TypingIndicator() {
  return (
    <div className="flex items-center gap-2 px-4 py-3 message-bubble-ai rounded-2xl rounded-tl-sm max-w-[120px]">
      <div className="flex gap-1 items-center">
        {[0, 1, 2].map((i) => (
          <div key={i} className="typing-dot w-2 h-2 rounded-full bg-green-400" style={{ animationDelay: `${i * 0.2}s` }} />
        ))}
      </div>
      <span className="text-xs text-green-400/60">IA...</span>
    </div>
  )
}

// ── Message bubble ────────────────────────────────────────────────
function MessageBubble({ msg, onPlayAudio }: { msg: Message; onPlayAudio: (base64: string, mime: string) => void }) {
  const isUser = msg.role === 'user'

  return (
    <div className={`flex gap-3 animate-fade-in-up ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* Avatar */}
      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold
        ${isUser
          ? 'bg-gradient-to-br from-violet-500 to-purple-700 text-white'
          : 'bg-gradient-to-br from-green-400 to-emerald-600 text-black'}`}>
        {isUser ? 'A' : 'AI'}
      </div>

      {/* Bubble */}
      <div className={`max-w-[75%] flex flex-col gap-1 ${isUser ? 'items-end' : 'items-start'}`}>
        <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed
          ${isUser ? 'message-bubble-user rounded-tr-sm text-slate-200' : 'message-bubble-ai rounded-tl-sm text-slate-100'}`}>
          {msg.content}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-600">{formatTime(msg.timestamp)}</span>

          {/* Bouton audio si dispo */}
          {msg.audioBase64 && (
            <button
              onClick={() => onPlayAudio(msg.audioBase64!, msg.audioMimeType ?? 'audio/wav')}
              className="flex items-center gap-1 px-2 py-1 rounded-full bg-green-400/10 border border-green-400/20
                hover:bg-green-400/20 transition-all text-green-400 text-xs"
              title="Écouter"
            >
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path d="M6.3 2.841A1.5 1.5 0 004 4.11v11.78a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z"/>
              </svg>
              Audio
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

// ── Main component ────────────────────────────────────────────────
export default function AIChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: genId(),
      role: 'assistant',
      content: 'Bonjour ! Je suis Recolty IA, votre copilote agricole. Posez-moi une question sur votre exploitation, vos cultures ou vos projets.',
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [withVoice, setWithVoice] = useState(false)
  const [backendOk, setBackendOk] = useState<boolean | null>(null)

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])

  // ── Scroll auto ──────────────────────────────────────────────
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // ── Health check backend ──────────────────────────────────────
  useEffect(() => {
    fetch('/api/health')
      .then((r) => setBackendOk(r.ok))
      .catch(() => setBackendOk(false))
  }, [])

  // ── Historique pour le contexte IA ───────────────────────────
  const getHistory = useCallback((): ChatMessage[] => {
    return messages
      .filter((m) => !m.isLoading)
      .slice(-8)
      .map((m) => ({ role: m.role, content: m.content }))
  }, [messages])

  // ── Envoi texte ────────────────────────────────────────────────
  const handleSend = async () => {
    const text = input.trim()
    if (!text || isLoading) return

    const userMsg: Message = { id: genId(), role: 'user', content: text, timestamp: new Date() }
    const loadingMsg: Message = { id: genId(), role: 'assistant', content: '', timestamp: new Date(), isLoading: true }

    setMessages((prev) => [...prev, userMsg, loadingMsg])
    setInput('')
    setIsLoading(true)

    try {
      const res = await sendMessage(text, getHistory(), { withVoice })
      const aiMsg: Message = {
        id: loadingMsg.id,
        role: 'assistant',
        content: res.success ? res.response : (res.error ?? 'Une erreur est survenue.'),
        audioBase64: res.audioBase64,
        audioMimeType: res.audioMimeType,
        timestamp: new Date(),
      }
      setMessages((prev) => prev.map((m) => (m.id === loadingMsg.id ? aiMsg : m)))

      if (res.audioBase64) {
        setIsSpeaking(true)
        playAudio(res.audioBase64, res.audioMimeType ?? 'audio/wav')
        setTimeout(() => setIsSpeaking(false), 4000)
      }
    } catch {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === loadingMsg.id
            ? { ...m, content: 'Connexion au serveur impossible. Vérifiez que le backend tourne.', isLoading: false }
            : m
        )
      )
    } finally {
      setIsLoading(false)
    }
  }

  // ── Enregistrement vocal ───────────────────────────────────────
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      chunksRef.current = []
      const mr = new MediaRecorder(stream, { mimeType: 'audio/webm' })
      mr.ondataavailable = (e) => { if (e.data.size > 0) chunksRef.current.push(e.data) }
      mr.onstop = async () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' })
        stream.getTracks().forEach((t) => t.stop())
        await handleVoiceSend(blob)
      }
      mr.start()
      mediaRecorderRef.current = mr
      setIsRecording(true)
    } catch {
      alert('Microphone non accessible')
    }
  }

  const stopRecording = () => {
    mediaRecorderRef.current?.stop()
    setIsRecording(false)
  }

  const handleVoiceSend = async (blob: Blob) => {
    const loadingMsg: Message = {
      id: genId(), role: 'assistant', content: '', timestamp: new Date(), isLoading: true,
    }
    const voiceUserMsg: Message = {
      id: genId(), role: 'user', content: '🎤 Message vocal...', timestamp: new Date(),
    }
    setMessages((prev) => [...prev, voiceUserMsg, loadingMsg])
    setIsLoading(true)

    try {
      const res = await sendVoiceMessage(blob, getHistory())
      // Mettre à jour le message user avec la transcription
      const transcribed = res.transcribedText ?? '🎤 Message vocal'
      setMessages((prev) =>
        prev.map((m) => m.id === voiceUserMsg.id ? { ...m, content: `🎤 ${transcribed}` } : m)
      )
      const aiMsg: Message = {
        id: loadingMsg.id,
        role: 'assistant',
        content: res.success ? res.response : (res.error ?? 'Erreur lors du traitement vocal.'),
        audioBase64: res.audioBase64,
        audioMimeType: res.audioMimeType,
        timestamp: new Date(),
      }
      setMessages((prev) => prev.map((m) => (m.id === loadingMsg.id ? aiMsg : m)))

      if (res.audioBase64) {
        setIsSpeaking(true)
        playAudio(res.audioBase64, res.audioMimeType ?? 'audio/wav')
        setTimeout(() => setIsSpeaking(false), 4000)
      }
    } catch {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === loadingMsg.id ? { ...m, content: 'Erreur de traitement vocal.', isLoading: false } : m
        )
      )
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() }
  }

  // ── Render ─────────────────────────────────────────────────────
  return (
    <div className="flex flex-col h-screen hex-grid overflow-hidden">

      {/* Ambient glow */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-green-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-violet-500/5 rounded-full blur-3xl" />
      </div>

      {/* ── Header ──────────────────────────────────────────── */}
      <header className="relative z-10 flex items-center justify-between px-6 py-4 glass border-b border-white/5">
        <div className="flex items-center gap-3">
          {/* Logo animé */}
          <div className="relative w-10 h-10">
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-green-400 to-emerald-600 animate-float" />
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-green-400 to-emerald-600 opacity-30"
              style={{ animation: 'pulse-ring 2s ease-out infinite' }} />
            <div className="relative w-full h-full rounded-xl flex items-center justify-center">
              <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}
                  d="M12 3C6.5 3 2 7.5 2 12s4.5 9 10 9 10-4.5 10-9-4.5-9-10-9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}
                  d="M8 12h8M12 8v8" />
              </svg>
            </div>
          </div>

          <div>
            <h1 className="font-semibold text-white tracking-wide" style={{ fontFamily: 'Space Grotesk' }}>
              Recolty <span className="text-green-400">IA</span>
            </h1>
            <p className="text-xs text-slate-500">Copilote agricole intelligent</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Status backend */}
          <div className="flex items-center gap-1.5 text-xs">
            <div className={`w-2 h-2 rounded-full ${backendOk === null ? 'bg-yellow-400 animate-pulse' : backendOk ? 'bg-green-400' : 'bg-red-400'}`} />
            <span className="text-slate-500">{backendOk === null ? 'Connexion...' : backendOk ? 'Backend actif' : 'Backend offline'}</span>
          </div>

          {/* Waveform IA */}
          <WaveformBars active={isSpeaking} />
        </div>
      </header>

      {/* ── Messages ────────────────────────────────────────── */}
      <main className="flex-1 overflow-y-auto px-4 py-6 space-y-5 relative z-10">
        <div className="max-w-2xl mx-auto space-y-5">
          {messages.map((msg) => (
            msg.isLoading
              ? <div key={msg.id} className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center text-xs font-bold text-black flex-shrink-0">AI</div>
                  <TypingIndicator />
                </div>
              : <MessageBubble key={msg.id} msg={msg} onPlayAudio={playAudio} />
          ))}
          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* ── Quick prompts ────────────────────────────────────── */}
      <div className="relative z-10 px-4 pb-2">
        <div className="max-w-2xl mx-auto flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {[
            'Conseils irrigation tomates 🍅',
            'Mes bénéfices ce mois',
            'Alertes importantes',
            'Résumé activité',
          ].map((q) => (
            <button
              key={q}
              onClick={() => { setInput(q); }}
              className="flex-shrink-0 px-3 py-1.5 rounded-full glass text-xs text-slate-400
                hover:text-green-400 hover:border-green-400/30 transition-all border border-white/5"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* ── Input bar ───────────────────────────────────────── */}
      <footer className="relative z-10 px-4 pb-6 pt-2">
        <div className="max-w-2xl mx-auto">
          <div className={`flex items-end gap-3 p-3 glass rounded-2xl input-glow transition-all
            ${isRecording ? 'border-red-400/40 shadow-[0_0_20px_rgba(248,113,113,0.1)]' : ''}`}>

            {/* Textarea */}
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={isRecording ? '🔴 Enregistrement en cours...' : 'Posez votre question agricole...'}
              rows={1}
              disabled={isLoading || isRecording}
              className="flex-1 bg-transparent text-slate-200 placeholder-slate-600 text-sm resize-none
                outline-none leading-relaxed max-h-32 disabled:opacity-50"
              style={{ minHeight: '24px' }}
            />

            {/* Toggle voix dans réponse */}
            <button
              onClick={() => setWithVoice((v) => !v)}
              title={withVoice ? 'Réponse audio ON' : 'Réponse audio OFF'}
              className={`p-2 rounded-xl transition-all flex-shrink-0
                ${withVoice
                  ? 'bg-green-400/20 text-green-400 border border-green-400/30'
                  : 'glass text-slate-500 hover:text-slate-300'}`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M15.536 8.464a5 5 0 010 7.072M12 6v12M8.464 8.464a5 5 0 000 7.072" />
              </svg>
            </button>

            {/* Bouton micro */}
            <button
              onMouseDown={startRecording}
              onMouseUp={stopRecording}
              onTouchStart={startRecording}
              onTouchEnd={stopRecording}
              disabled={isLoading}
              className={`p-2 rounded-xl flex-shrink-0 transition-all relative
                ${isRecording
                  ? 'bg-red-500 text-white scale-110'
                  : 'glass text-slate-400 hover:text-green-400 hover:border-green-400/30'}`}
              title="Maintenir pour parler"
            >
              {isRecording && (
                <span className="absolute inset-0 rounded-xl bg-red-400 animate-ping opacity-30" />
              )}
              <svg className="w-4 h-4 relative" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M19 10v2a7 7 0 01-14 0v-2M12 19v4M8 23h8" />
              </svg>
            </button>

            {/* Bouton envoyer */}
            <button
              onClick={handleSend}
              disabled={!input.trim() || isLoading || isRecording}
              className="p-2 rounded-xl flex-shrink-0 transition-all
                bg-gradient-to-br from-green-400 to-emerald-500 text-black font-bold
                hover:from-green-300 hover:to-emerald-400
                disabled:opacity-30 disabled:cursor-not-allowed disabled:grayscale
                glow-green"
            >
              {isLoading
                ? <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                : <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                  </svg>
              }
            </button>
          </div>

          <p className="text-center text-xs text-slate-700 mt-2">
            Entrée pour envoyer · Maintenir 🎤 pour parler · {withVoice ? '🔊 Audio activé' : '🔇 Audio désactivé'}
          </p>
        </div>
      </footer>
    </div>
  )
}
