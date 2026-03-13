import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, ChevronDown, Send, Mic, MicOff, Volume2, VolumeX, Leaf } from 'lucide-react';
import { sendMessage, sendVoiceMessage, ensureAuth } from '../services/aiApi';

const genId = () => Math.random().toString(36).slice(2, 10);
const formatTime = (d) => d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

// Singleton audio
let _audio = null;
function playAudio(b64, mime, onEnd) {
  if (_audio) { _audio.pause(); _audio.onended = null; _audio = null; }
  const a = new Audio(`data:${mime};base64,${b64}`);
  a.onended = () => { _audio = null; onEnd?.(); };
  a.onerror = () => { _audio = null; onEnd?.(); };
  _audio = a;
  a.play().catch(() => onEnd?.());
}

function getBestMime() {
  const list = ['audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus', 'audio/mp4'];
  return list.find((m) => MediaRecorder.isTypeSupported(m)) ?? '';
}

function getUserInitial() {
  try {
    const u = JSON.parse(localStorage.getItem('recolty_user') ?? '{}');
    return (u.fullName?.[0] ?? '').toUpperCase() || 'M';
  } catch { return 'M'; }
}

const QUICK = [
  { label: '📊 Bénéfices', text: 'Quels sont mes bénéfices ce mois ?' },
  { label: '💧 Irrigation', text: "Conseils d'irrigation pour mes cultures" },
  { label: '📋 Activité', text: 'Résumé de mon activité récente' },
  { label: '⚠️ Alertes', text: 'Alertes importantes sur mon exploitation ?' },
];

function TypingDots() {
  return (
    <div className="flex items-center gap-1 py-1">
      {[0, 1, 2].map((i) => (
        <div key={i} className="w-2 h-2 rounded-full bg-brand ai-typing-dot"
          style={{ animationDelay: `${i * 0.2}s` }} />
      ))}
    </div>
  );
}

function WaveBar() {
  return (
    <div className="flex items-end gap-[3px] h-4">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="w-[3px] rounded-full bg-brand ai-wave-bar"
          style={{ minHeight: '4px', maxHeight: '16px', animationDelay: `${i * 0.15}s` }} />
      ))}
    </div>
  );
}

function Bubble({ msg, userInitial, onPlay }) {
  const isUser = msg.role === 'user';
  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
      className={`flex gap-2.5 ${isUser ? 'flex-row-reverse' : ''}`}>
      <div className={`w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold mt-0.5
        ${isUser ? 'bg-brand text-white' : 'bg-brand-light text-brand border border-brand/20'}`}>
        {isUser ? userInitial : <Leaf size={12} />}
      </div>
      <div className={`flex flex-col gap-1 max-w-[80%] ${isUser ? 'items-end' : 'items-start'}`}>
        <div className={`px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap shadow-sm
          ${isUser ? 'bg-brand text-white rounded-tr-sm' : 'bg-white text-slate-700 border border-slate-100 rounded-tl-sm'}`}>
          {msg.isLoading ? <TypingDots /> : msg.content}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-slate-400">{formatTime(msg.timestamp)}</span>
          {msg.audioBase64 && !msg.isLoading && (
            <button onClick={() => onPlay(msg.audioBase64, msg.audioMimeType ?? 'audio/wav')}
              className="flex items-center gap-1 text-[11px] text-brand hover:text-brand-dark font-medium">
              <Volume2 size={11} /> Écouter
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function FloatingChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{
    id: genId(), role: 'assistant', timestamp: new Date(),
    content: "Bonjour ! 👋 Je suis Recolty IA. Posez-moi une question sur votre exploitation.",
  }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [recording, setRecording] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [withVoice, setWithVoice] = useState(false);
  const [unread, setUnread] = useState(0);
  const [userInitial] = useState(getUserInitial);

  const endRef = useRef(null);
  const inputRef = useRef(null);
  const mrRef = useRef(null);
  const chunksRef = useRef([]);

  useEffect(() => { ensureAuth().catch(() => {}); }, []);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);
  useEffect(() => {
    if (open) { setUnread(0); setTimeout(() => inputRef.current?.focus(), 150); }
  }, [open]);

  const getHistory = useCallback(() =>
    messages.filter((m) => !m.isLoading).slice(-8).map((m) => ({ role: m.role, content: m.content }))
  , [messages]);

  const pushLoading = () => {
    const id = genId();
    setMessages((p) => [...p, { id, role: 'assistant', content: '', timestamp: new Date(), isLoading: true }]);
    return id;
  };

  const resolve = (id, patch) =>
    setMessages((p) => p.map((m) => m.id === id ? { ...m, ...patch, isLoading: false } : m));

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    setMessages((p) => [...p, { id: genId(), role: 'user', content: text, timestamp: new Date() }]);
    setInput('');
    setLoading(true);
    const lid = pushLoading();
    try {
      await ensureAuth();
      const res = await sendMessage(text, getHistory(), { withVoice });
      resolve(lid, {
        content: res.success ? res.response : (res.error ?? 'Erreur.'),
        audioBase64: res.audioBase64, audioMimeType: res.audioMimeType,
      });
      if (res.audioBase64) { setSpeaking(true); playAudio(res.audioBase64, res.audioMimeType ?? 'audio/wav', () => setSpeaking(false)); }
      if (!open) setUnread((u) => u + 1);
    } catch {
      resolve(lid, { content: 'Impossible de joindre le serveur. Vérifiez que le backend tourne.' });
    } finally { setLoading(false); }
  };

  const startRec = async () => {
    if (recording || loading) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mime = getBestMime();
      chunksRef.current = [];
      const mr = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
      mr.ondataavailable = (e) => { if (e.data.size > 0) chunksRef.current.push(e.data); };
      mr.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        if (!chunksRef.current.length) return;
        const blob = new Blob(chunksRef.current, { type: mime || 'audio/webm' });
        await handleVoice(blob, mime || 'audio/webm');
      };
      mr.start(); mrRef.current = mr; setRecording(true);
    } catch { alert('Microphone inaccessible.'); }
  };

  const stopRec = () => { mrRef.current?.stop(); mrRef.current = null; setRecording(false); };

  const handleVoice = async (blob, mime) => {
    const uid = genId();
    setMessages((p) => [...p, { id: uid, role: 'user', content: '🎤 Message vocal...', timestamp: new Date() }]);
    setLoading(true);
    const lid = pushLoading();
    try {
      const ext = mime.split('/')[1]?.split(';')[0] ?? 'webm';
      const res = await sendVoiceMessage(new File([blob], `rec.${ext}`, { type: mime }), getHistory());
      setMessages((p) => p.map((m) => m.id === uid ? { ...m, content: `🎤 ${res.transcribedText ?? 'Message vocal'}` } : m));
      resolve(lid, { content: res.success ? res.response : (res.error ?? 'Erreur.'), audioBase64: res.audioBase64, audioMimeType: res.audioMimeType });
      if (res.audioBase64) { setSpeaking(true); playAudio(res.audioBase64, res.audioMimeType ?? 'audio/wav', () => setSpeaking(false)); }
    } catch { resolve(lid, { content: 'Erreur vocale. Réessayez.' }); }
    finally { setLoading(false); }
  };

  const onKey = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed bottom-24 right-6 z-50 flex flex-col bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden"
            style={{ width: '360px', height: '520px' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 flex-shrink-0">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-9 h-9 rounded-2xl bg-brand flex items-center justify-center shadow-lg shadow-brand/20">
                    <Sparkles size={17} className="text-white" />
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-white" />
                </div>
                <div>
                  <p className="text-sm font-black text-slate-800">Recolty IA</p>
                  <div className="flex items-center gap-1.5 h-4">
                    {speaking ? <WaveBar /> : <p className="text-[11px] text-brand font-semibold">En ligne · Copilote agricole</p>}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button onClick={() => setWithVoice((v) => !v)} title={withVoice ? 'Désactiver audio' : 'Activer audio'}
                  className={`p-2 rounded-xl transition-all ${withVoice ? 'bg-brand-light text-brand' : 'text-slate-400 hover:bg-slate-50'}`}>
                  {withVoice ? <Volume2 size={16} /> : <VolumeX size={16} />}
                </button>
                <button onClick={() => setOpen(false)} className="p-2 rounded-xl text-slate-400 hover:bg-slate-50 transition-all">
                  <ChevronDown size={16} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-slate-50/50">
              {messages.map((msg) => <Bubble key={msg.id} msg={msg} userInitial={userInitial} onPlay={(b, m) => { setSpeaking(true); playAudio(b, m, () => setSpeaking(false)); }} />)}
              <div ref={endRef} />
            </div>

            {/* Suggestions */}
            <div className="px-3 py-2 flex gap-1.5 overflow-x-auto border-t border-slate-100 flex-shrink-0" style={{ scrollbarWidth: 'none' }}>
              {QUICK.map((q) => (
                <button key={q.label} onClick={() => { setInput(q.text); inputRef.current?.focus(); }}
                  className="flex-shrink-0 px-3 py-1.5 rounded-full text-[11px] font-semibold text-slate-500
                    border border-slate-200 hover:border-brand hover:text-brand hover:bg-brand-light/50
                    transition-all whitespace-nowrap bg-white">
                  {q.label}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="px-4 pb-4 pt-2 flex-shrink-0">
              <div className={`flex items-end gap-2 px-4 py-3 rounded-2xl border transition-all
                ${recording ? 'border-red-300 bg-red-50'
                  : 'border-slate-200 bg-slate-50 focus-within:border-brand focus-within:bg-white focus-within:shadow-sm focus-within:shadow-brand/10'}`}>
                <textarea ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)}
                  onKeyDown={onKey} placeholder={recording ? '🔴 Parlez...' : 'Votre question...'}
                  rows={1} disabled={loading || recording}
                  className="flex-1 bg-transparent text-slate-700 placeholder-slate-400 text-sm resize-none outline-none max-h-24 disabled:opacity-50 py-0.5" />

                <button onMouseDown={startRec} onMouseUp={stopRec}
                  onMouseLeave={recording ? stopRec : undefined}
                  onTouchStart={startRec} onTouchEnd={stopRec}
                  disabled={loading} title="Maintenir pour dicter"
                  className={`relative p-2 rounded-xl flex-shrink-0 select-none transition-all
                    ${recording ? 'bg-red-500 text-white scale-110 shadow-lg shadow-red-200' : 'text-slate-400 hover:text-brand hover:bg-brand-light disabled:opacity-30'}`}>
                  {recording && <span className="absolute inset-0 rounded-xl bg-red-400 animate-ping opacity-30" />}
                  {recording ? <MicOff size={16} className="relative z-10" /> : <Mic size={16} />}
                </button>

                <button onClick={send} disabled={!input.trim() || loading || recording}
                  className="p-2 rounded-xl flex-shrink-0 bg-brand text-white hover:bg-brand-dark
                    disabled:opacity-30 disabled:cursor-not-allowed transition-all active:scale-95 shadow-sm shadow-brand/20">
                  {loading
                    ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    : <Send size={16} />}
                </button>
              </div>
              <p className="text-center text-[10px] text-slate-400 mt-2 font-medium">Recolty IA · Propulsé par Groq</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bouton flottant */}
      <motion.button whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }}
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-2xl bg-brand text-white
          flex items-center justify-center shadow-2xl shadow-brand/30 hover:bg-brand-dark transition-colors">
        <AnimatePresence>
          {unread > 0 && !open && (
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
              className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-red-500 text-white
                text-[10px] font-bold flex items-center justify-center border-2 border-white">
              {unread > 9 ? '9+' : unread}
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence mode="wait">
          {open
            ? <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}><X size={22} /></motion.div>
            : <motion.div key="s" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}><Sparkles size={22} /></motion.div>
          }
        </AnimatePresence>
      </motion.button>
    </>
  );
}
