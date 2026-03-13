import { Router } from 'express';
import multer from 'multer';
import auth from '../middleware/auth.js';
import {
  handleChat,
  handleVoiceChat,
  handleDashboardSummary,
  handleRecommendations,
  handleDiagnosis,
  handleDocumentRead,
} from '../services/ai/aiOrchestrator.js';

const router = Router();

// Stockage audio en mémoire (pas sur disque) — max 10 MB
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = ['audio/webm', 'audio/mp4', 'audio/wav', 'audio/mpeg', 'audio/ogg'];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Format audio non supporté'));
    }
  },
});

// ─── A. Chat IA textuel ───────────────────────────────────────
// POST /api/ai/chat
// Body: { message, history?, projectId?, withVoiceResponse? }
router.post('/chat', auth, async (req, res) => {
  const { message, history, projectId, withVoiceResponse } = req.body;

  if (!message?.trim()) {
    return res.status(400).json({ success: false, error: 'Le message est requis' });
  }

  const result = await handleChat({
    userId: req.user._id,
    user: { fullName: req.user.fullName, role: req.user.role },
    message,
    history: history || [],
    projectId: projectId || null,
    withVoiceResponse: withVoiceResponse || false,
  });

  res.json(result);
});

// ─── A. Chat IA vocal ─────────────────────────────────────────
// POST /api/ai/voice-chat
// Form-data: audio (fichier), history? (JSON string), projectId?
router.post('/voice-chat', auth, upload.single('audio'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, error: 'Fichier audio requis' });
  }

  let history = [];
  try {
    history = req.body.history ? JSON.parse(req.body.history) : [];
  } catch {
    history = [];
  }

  const result = await handleVoiceChat({
    audioBuffer: req.file.buffer,
    filename: req.file.originalname || 'audio.webm',
    userId: req.user._id,
    user: { fullName: req.user.fullName, role: req.user.role },
    history,
    projectId: req.body.projectId || null,
  });

  res.json(result);
});

// ─── B. Résumé Dashboard ─────────────────────────────────────
// POST /api/ai/dashboard-summary
router.post('/dashboard-summary', auth, async (req, res) => {
  const result = await handleDashboardSummary({
    userId: req.user._id,
    user: { fullName: req.user.fullName, role: req.user.role },
  });
  res.json(result);
});

// ─── C. Recommandations agricoles ────────────────────────────
// POST /api/ai/recommendations
// Body: { projectId? }
router.post('/recommendations', auth, async (req, res) => {
  const result = await handleRecommendations({
    userId: req.user._id,
    user: { fullName: req.user.fullName, role: req.user.role },
    projectId: req.body.projectId || null,
  });
  res.json(result);
});

// ─── D. Diagnostic assisté ───────────────────────────────────
// POST /api/ai/diagnose
// Body: { symptomText?, imageUrl? }
router.post('/diagnose', auth, async (req, res) => {
  const { symptomText, imageUrl } = req.body;

  if (!symptomText && !imageUrl) {
    return res.status(400).json({ success: false, error: 'Décrivez le problème ou fournissez une image' });
  }

  const result = await handleDiagnosis({
    userId: req.user._id,
    user: { fullName: req.user.fullName, role: req.user.role },
    symptomText: symptomText || '',
    imageUrl: imageUrl || null,
  });

  res.json(result);
});

// ─── E. Lecture de document ───────────────────────────────────
// POST /api/ai/read-document
// Body: { documentContent?, documentType?, imageUrl? }
router.post('/read-document', auth, async (req, res) => {
  const { documentContent, documentType, imageUrl } = req.body;

  if (!documentContent && !imageUrl) {
    return res.status(400).json({ success: false, error: 'Contenu ou image du document requis' });
  }

  const result = await handleDocumentRead({
    documentContent: documentContent || '',
    documentType: documentType || 'document',
    imageUrl: imageUrl || null,
  });

  res.json(result);
});

export default router;
