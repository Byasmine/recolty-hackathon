import { useState, useRef, useEffect, useCallback } from 'react'
import { sendMessage, sendVoiceMessage, ensureAuth, type ChatMessage } from '../services/aiApi'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  audioBase64?: string
  audioMimeType?: string
  timestamp: Date
  isLoading?: boolean
}

const genId = () => Math.random().toString(36).slice(2)

const formatTime = (d: Date) =>
  d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })

// ── Audio singleton — arrête l'audio courant avant d'en jouer un nouveau ──
let currentAudio: HTMLAudioElement | null = null

function playAudio(
  base64: string,
  mime: string,
  onEnd?: () => void
): void {
  if (currentAudio) {
    currentAudio.pause()
    currentAudio.onended = null
    currentAudio = null
  }
  const audio = new Audio(`data:${mime};base64,${base64}`)
  audio.onended = () => {
    currentAudio = null
    onEnd?.()
  }
  audio.onerror = () => {
    currentAudio = null
    onEnd?.()
  }
  currentAudio = audio
  audio.play().catch(() => onEnd?.())
}

// ── Détecte le meilleur mimeType audio supporté par le navigateur ──
function getBestAudioMime(): string {
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/ogg;codecs=opus',
    'audio/mp4',
  ]
  for (const mime of candidates) {
    if (MediaRecorder.isTypeSupported(mime)) return mime
  }
  return ''
}

// ── Initiale de l'utilisateur connecté ──
function getUserInitial(): string {
  try {
    const raw = localStorage.getItem('recolty_user')
    if (raw) {
      const u = JSON.parse(raw)
      return (u.fullName as string)?.[0]?.toUpperCase() ?? 'M'
    }
  } catch {
    // ignore
  }
  return 'M'
}

// ─────────────────────────────────────────────────────────────
// Sous-composants
// ─────────────────────────────────────────────────────────────

function TypingDots() {
  return (
    <div className="flex items-center gap-1 px-3 py-2.5">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-green-400 typing-dot"
          style={{ animationDelay: `${i * 0.2}s` }}
        />
      ))}
    </div>
  )
}

function Bubble({
  msg,
  userInitial,
  onPlay,
}: {
  msg: Message
  userInitial: string
  onPlay: (b64: string, mime: string, onEnd: () => void) => void
}) {
  const isUser = msg.role === 'user'
  return (
    <div className={`flex gap-2 mb-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      <div
        className={`w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-[10px] font-bold mt-0.5
          ${isUser
            ? 'bg-violet-600 text-white'
            : 'bg-gradient-to-br from-green-400 to-emerald-500 text-black'}`}
      >
        {isUser ? userInitial : 'IA'}
      </div>

      <div className={`flex flex-col gap-0.5 max-w-[78%] ${isUser ? 'items-end' : 'items-start'}`}>
        <div
          className={`px-3 py-2 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap
            ${isUser
              ? 'bg-violet-600/20 border border-violet-500/25 text-slate-200 rounded-tr-sm'
              : 'bg-green-500/10 border border-green-500/20 text-slate-100 rounded-tl-sm'}`}
        >
          {msg.isLoading ? <TypingDots /> : msg.content}
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-slate-600">{formatTime(msg.timestamp)}</span>
          {msg.audioBase64 && !msg.isLoading && (
            <button
              onClick={() => onPlay(msg.audioBase64!, msg.audioMimeType ?? 'audio/wav', () => {})}
              className="text-[10px] text-green-400 hover:text-green-300 flex items-center gap-0.5 transition-colors"
            >
              <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M6.3 2.841A1.5 1.5 0 004 4.11v11.78a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
              </svg>
              écouter
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

function Waveform({ active }: { active: boolean }) {
  return (
    <div className={`flex items-end gap-[2px] h-3.5 transition-opacity duration-300 ${active ? 'opacity-100' : 'opacity-0'}`}>
      {[...Array(4)].map((_, i) => (
        <div
          key={i}
          className="w-[2px] bg-green-400 rounded-full wave-bar"
          style={{ minHeight: '3px', maxHeight: '14px' }}
        />
      ))}
    </div>
  )
}

const QUICK_PROMPTS = [
  'Mes bénéfices ce mois ?',
  'Conseil irrigation',
  'Résumé de mon activité',
  'Alertes importantes',
]

// ─────────────────────────────────────────────────────────────
// Composant principal
// ─────────────────────────────────────────────────────────────

export default function FloatingChat() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: genId(),
      role: 'assistant',
      content: "Bonjour ! 👋 Je suis Recolty IA, votre copilote agricole. Comment puis-je vous aider aujourd'hui ?",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [recording, setRecording] = useState(false)
  const [speaking, setSpeaking] = useState(false)
  const [withVoice, setWithVoice] = useState(false)
  const [unread, setUnread] = useState(0)
  const [userInitial] = useState(getUserInitial)

  const endRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const mrRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])

  // Auto-login silencieux au montage
  useEffect(() => {
    ensureAuth().catch(() => {})
  }, [])

  // Scroll automatique vers le bas
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Focus et reset non-lus quand le chat s'ouvre
  useEffect(() => {
    if (open) {
      setUnread(0)
      setTimeout(() => inputRef.current?.focus(), 120)
    }
  }, [open])

  const getHistory = useCallback((): ChatMessage[] =>
    messages
      .filter((m) => !m.isLoading)
      .slice(-8)
      .map((m) => ({ role: m.role, content: m.content }))
  , [messages])

  const pushLoading = (): string => {
    const id = genId()
    setMessages((prev) => [
      ...prev,
      { id, role: 'assistant', content: '', timestamp: new Date(), isLoading: true },
    ])
    return id
  }

  const resolveLoading = (id: string, patch: Partial<Message>) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, ...patch, isLoading: false } : m))
    )
  }

  // ── Envoi d'un message texte ────────────────────────────────
  const send = async () => {
    const text = input.trim()
    if (!text || loading) return

    setMessages((prev) => [
      ...prev,
      { id: genId(), role: 'user', content: text, timestamp: new Date() },
    ])
    setInput('')
    setLoading(true)
    const lid = pushLoading()

    try {
      await ensureAuth()
      const res = await sendMessage(text, getHistory(), { withVoice })

      resolveLoading(lid, {
        content: res.success ? res.response : (res.error ?? 'Une erreur est survenue.'),
        audioBase64: res.audioBase64,
        audioMimeType: res.audioMimeType,
      })

      if (res.audioBase64) {
        setSpeaking(true)
        playAudio(res.audioBase64, res.audioMimeType ?? 'audio/wav', () => setSpeaking(false))
      }

      if (!open) setUnread((u) => u + 1)
    } catch {
      resolveLoading(lid, { content: 'Impossible de joindre le serveur. Réessayez dans un instant.' })
    } finally {
      setLoading(false)
    }
  }

  // ── Enregistrement vocal ────────────────────────────────────
  const startRecording = async () => {
    if (recording || loading) return
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mime = getBestAudioMime()
      chunksRef.current = []

      const mr = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined)

      mr.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data)
      }

      mr.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop())
        if (chunksRef.current.length === 0) return
        const blob = new Blob(chunksRef.current, { type: mime || 'audio/webm' })
        await handleVoice(blob, mime || 'audio/webm')
      }

      mr.start()
      mrRef.current = mr
      setRecording(true)
    } catch {
      alert('Microphone inaccessible. Vérifiez les permissions du navigateur.')
    }
  }

  const stopRecording = () => {
    mrRef.current?.stop()
    mrRef.current = null
    setRecording(false)
  }

  const handleVoice = async (blob: Blob, mime: string) => {
    const userMsgId = genId()
    setMessages((prev) => [
      ...prev,
      { id: userMsgId, role: 'user', content: '🎤 Message vocal...', timestamp: new Date() },
    ])
    setLoading(true)
    const lid = pushLoading()

    try {
      await ensureAuth()
      const file = new File([blob], `recording.${mime.split('/')[1]?.split(';')[0] ?? 'webm'}`, { type: mime })
      const res = await sendVoiceMessage(file as unknown as Blob, getHistory())

      setMessages((prev) =>
        prev.map((m) =>
          m.id === userMsgId
            ? { ...m, content: `🎤 ${res.transcribedText ?? 'Message vocal'}` }
            : m
        )
      )

      resolveLoading(lid, {
        content: res.success ? res.response : (res.error ?? 'Erreur vocale.'),
        audioBase64: res.audioBase64,
        audioMimeType: res.audioMimeType,
      })

      if (res.audioBase64) {
        setSpeaking(true)
        playAudio(res.audioBase64, res.audioMimeType ?? 'audio/wav', () => setSpeaking(false))
      }
    } catch {
      resolveLoading(lid, { content: 'Erreur lors du traitement vocal. Réessayez.' })
    } finally {
      setLoading(false)
    }
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      send()
    }
  }

  const handlePlayAudio = (b64: string, mime: string, onEnd: () => void) => {
    setSpeaking(true)
    playAudio(b64, mime, () => {
      setSpeaking(false)
      onEnd()
    })
  }

  // ─────────────────────────────────────────────────────────────
  return (
    <>
      {/* ── Panneau de chat ──────────────────────────────────── */}
      <div
        className={`fixed bottom-24 right-5 z-50 transition-all duration-300 ease-out
          ${open
            ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 scale-95 translate-y-4 pointer-events-none'
          }`}
        style={{ width: '360px', height: '520px' }}
      >
        <div
          className="flex flex-col h-full rounded-2xl overflow-hidden shadow-2xl"
          style={{
            background: 'rgba(5, 12, 20, 0.97)',
            border: '1px solid rgba(34,197,94,0.18)',
            boxShadow: '0 25px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(34,197,94,0.08)',
          }}
        >
          {/* ── Header ─────────────────────────────────────── */}
          <div
            className="flex items-center justify-between px-4 py-3 border-b border-white/5 flex-shrink-0"
            style={{ background: 'rgba(255,255,255,0.025)' }}
          >
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center">
                  <svg className="w-4 h-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}
                      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-green-400 border-2 border-[#050c14]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white leading-tight">Recolty IA</p>
                <div className="flex items-center gap-1 h-4">
                  {speaking ? (
                    <Waveform active />
                  ) : (
                    <p className="text-[10px] text-green-400">En ligne · Copilote agricole</p>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {/* Toggle réponse audio */}
              <button
                onClick={() => setWithVoice((v) => !v)}
                title={withVoice ? 'Désactiver réponse audio' : 'Activer réponse audio'}
                className={`p-1.5 rounded-lg transition-all
                  ${withVoice
                    ? 'bg-green-400/15 text-green-400 ring-1 ring-green-400/30'
                    : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'}`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M15.536 8.464a5 5 0 010 7.072M12 6v12M8.464 8.464a5 5 0 000 7.072" />
                </svg>
              </button>

              {/* Fermer */}
              <button
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-white/5 transition-all"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
          </div>

          {/* ── Messages ────────────────────────────────────── */}
          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-0.5">
            {messages.map((msg) => (
              <Bubble
                key={msg.id}
                msg={msg}
                userInitial={userInitial}
                onPlay={handlePlayAudio}
              />
            ))}
            <div ref={endRef} />
          </div>

          {/* ── Suggestions rapides ─────────────────────────── */}
          <div className="px-3 pb-2 flex gap-1.5 overflow-x-auto flex-shrink-0" style={{ scrollbarWidth: 'none' }}>
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                onClick={() => {
                  setInput(q)
                  inputRef.current?.focus()
                }}
                className="flex-shrink-0 px-2.5 py-1 rounded-full text-[10px] text-slate-400
                  border border-white/8 hover:border-green-400/30 hover:text-green-400
                  transition-all whitespace-nowrap bg-white/[0.02]"
              >
                {q}
              </button>
            ))}
          </div>

          {/* ── Zone de saisie ──────────────────────────────── */}
          <div className="px-3 pb-3 flex-shrink-0">
            <div
              className={`flex items-end gap-2 px-3 py-2 rounded-xl border transition-all
                ${recording
                  ? 'border-red-400/40 bg-red-500/5'
                  : 'border-white/8 bg-white/[0.03] focus-within:border-green-400/30 focus-within:bg-white/[0.04]'}`}
            >
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder={recording ? '🔴 Parlez maintenant...' : 'Votre question...'}
                rows={1}
                disabled={loading || recording}
                className="flex-1 bg-transparent text-slate-200 placeholder-slate-600 text-xs
                  resize-none outline-none leading-relaxed max-h-20 disabled:opacity-40 py-0.5"
              />

              {/* Bouton micro (maintenir appuyé) */}
              <button
                onMouseDown={startRecording}
                onMouseUp={stopRecording}
                onMouseLeave={recording ? stopRecording : undefined}
                onTouchStart={startRecording}
                onTouchEnd={stopRecording}
                disabled={loading}
                title="Maintenir appuyé pour dicter"
                className={`relative p-1.5 rounded-lg flex-shrink-0 select-none transition-all
                  ${recording
                    ? 'bg-red-500 text-white scale-110'
                    : 'text-slate-500 hover:text-green-400 hover:bg-white/5 disabled:opacity-30'}`}
              >
                {recording && (
                  <span className="absolute inset-0 rounded-lg bg-red-400 animate-ping opacity-20" />
                )}
                <svg className="w-3.5 h-3.5 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M19 10v2a7 7 0 01-14 0v-2M12 19v4M8 23h8" />
                </svg>
              </button>

              {/* Bouton envoyer */}
              <button
                onClick={send}
                disabled={!input.trim() || loading || recording}
                className="p-1.5 rounded-lg flex-shrink-0 bg-gradient-to-br from-green-400 to-emerald-500
                  text-black transition-all hover:from-green-300 hover:to-emerald-400
                  disabled:opacity-25 disabled:cursor-not-allowed active:scale-95"
              >
                {loading ? (
                  <div className="w-3.5 h-3.5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                ) : (
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}
                      d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bouton flottant ──────────────────────────────────── */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Ouvrir l'assistant IA"
        className="fixed bottom-5 right-5 z-50 w-14 h-14 rounded-2xl
          bg-gradient-to-br from-green-400 to-emerald-600 text-black
          flex items-center justify-center transition-all duration-300
          hover:scale-105 active:scale-95 shadow-2xl"
        style={{ boxShadow: '0 0 30px rgba(34,197,94,0.3), 0 8px 32px rgba(0,0,0,0.5)' }}
      >
        {/* Badge non-lus */}
        {unread > 0 && !open && (
          <div className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-red-500 text-white
            text-[10px] font-bold flex items-center justify-center border-2 border-[#040a0f]">
            {unread > 9 ? '9+' : unread}
          </div>
        )}

        {open ? (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        )}
      </button>
    </>
  )
}
