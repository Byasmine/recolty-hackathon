import { chatWithGroq, transcribeWithGroq } from './groq.js';
import { chatWithOpenAI, transcribeWithOpenAI, analyzeImageWithOpenAI } from './openai.js';
import { textToSpeech, isTTSAvailable } from './tts.js';
import { buildUserContext, formatContextForPrompt } from './contextBuilder.js';
import {
  buildChatPrompt,
  buildDashboardSummaryPrompt,
  buildRecommendationsPrompt,
  buildDiagnosticPrompt,
  buildDocumentReadPrompt,
} from './promptEngine.js';
import { formatAIResponse, formatAIError } from './responseFormatter.js';

/**
 * Appelle le LLM avec fallback automatique Groq → OpenAI
 * @param {Array} messages
 * @param {Object} options
 * @returns {string}
 */
const callLLM = async (messages, options = {}) => {
  if (process.env.GROQ_API_KEY) {
    try {
      return await chatWithGroq(messages, options);
    } catch (err) {
      console.warn('[AI] Groq indisponible, bascule sur OpenAI:', err.message);
    }
  }

  if (process.env.OPENAI_API_KEY) {
    return await chatWithOpenAI(messages, options);
  }

  throw new Error('Aucune clé API LLM configurée (GROQ_API_KEY ou OPENAI_API_KEY)');
};

/**
 * Transcrit un fichier audio en texte avec fallback
 * @param {Buffer} audioBuffer
 * @param {string} filename
 * @returns {string}
 */
const transcribeAudio = async (audioBuffer, filename) => {
  if (process.env.GROQ_API_KEY) {
    try {
      return await transcribeWithGroq(audioBuffer, filename);
    } catch (err) {
      console.warn('[AI] Whisper Groq indisponible, bascule sur OpenAI:', err.message);
    }
  }

  if (process.env.OPENAI_API_KEY) {
    return await transcribeWithOpenAI(audioBuffer, filename);
  }

  throw new Error('Aucune clé API de transcription configurée');
};

// ─────────────────────────────────────────────────────────────
// CAS D'USAGE A : Chat IA contextuel
// ─────────────────────────────────────────────────────────────

/**
 * @param {Object} params
 * @param {string} params.userId
 * @param {Object} params.user - { fullName, role }
 * @param {string} params.message - Texte de l'utilisateur (ou transcrit depuis voix)
 * @param {Array} params.history - Historique de conversation [{role, content}]
 * @param {string|null} params.projectId - Optionnel : contexte d'un projet précis
 * @param {boolean} params.withVoiceResponse - Retourner aussi un audio TTS
 * @returns {Object}
 */
export const handleChat = async ({ userId, user, message, history = [], projectId = null, withVoiceResponse = false }) => {
  try {
    const context = await buildUserContext(userId, projectId);
    const contextText = formatContextForPrompt(context, user);
    const messages = buildChatPrompt(contextText, message, history);

    const rawResponse = await callLLM(messages, {
      maxTokens: 450, // réponse courte
      temperature: 0.6,
    });

    const result = formatAIResponse(rawResponse, 'chat', {
      inputMessage: message,
      hasContext: !!contextText,
    });

    if (withVoiceResponse && isTTSAvailable()) {
      try {
        const audioBase64 = await textToSpeech(rawResponse);
        result.audioBase64 = audioBase64;
        result.audioMimeType = 'audio/wav';
      } catch (ttsErr) {
        console.warn('[AI] TTS indisponible:', ttsErr.message);
      }
    }

    return result;
  } catch (err) {
    return formatAIError(err);
  }
};

// ─────────────────────────────────────────────────────────────
// TRANSCRIPTION VOCALE → TEXTE
// ─────────────────────────────────────────────────────────────

/**
 * Transcrit un audio puis envoie la question au chat IA
 * @param {Object} params
 * @param {Buffer} params.audioBuffer
 * @param {string} params.filename
 * @param {string} params.userId
 * @param {Object} params.user
 * @param {Array} params.history
 * @param {string|null} params.projectId
 * @returns {Object}
 */
export const handleVoiceChat = async ({ audioBuffer, filename, userId, user, history, projectId }) => {
  try {
    const transcribedText = await transcribeAudio(audioBuffer, filename);

    if (!transcribedText?.trim()) {
      return formatAIError(new Error('Transcription vide'), "Je n'ai pas pu comprendre l'audio. Pouvez-vous réessayer ?");
    }

    const result = await handleChat({
      userId,
      user,
      message: transcribedText,
      history,
      projectId,
      withVoiceResponse: true,
    });

    result.transcribedText = transcribedText;
    result.useCase = 'voice_chat';

    return result;
  } catch (err) {
    return formatAIError(err);
  }
};

// ─────────────────────────────────────────────────────────────
// CAS D'USAGE B : Résumé Dashboard
// ─────────────────────────────────────────────────────────────

export const handleDashboardSummary = async ({ userId, user }) => {
  try {
    const context = await buildUserContext(userId);
    const contextText = formatContextForPrompt(context, user);
    const messages = buildDashboardSummaryPrompt(contextText);

    const rawResponse = await callLLM(messages, { maxTokens: 1200 });

    return formatAIResponse(rawResponse, 'dashboard_summary');
  } catch (err) {
    return formatAIError(err);
  }
};

// ─────────────────────────────────────────────────────────────
// CAS D'USAGE C : Recommandations agricoles
// ─────────────────────────────────────────────────────────────

export const handleRecommendations = async ({ userId, user, projectId }) => {
  try {
    const context = await buildUserContext(userId, projectId);
    const contextText = formatContextForPrompt(context, user);

    const project = context.projects?.[0];
    const projectName = project?.nom || 'votre projet';
    const cultureType = project?.culture || '';

    const messages = buildRecommendationsPrompt(contextText, projectName, cultureType);
    const rawResponse = await callLLM(messages, { maxTokens: 1200 });

    return formatAIResponse(rawResponse, 'recommendations', { projectName });
  } catch (err) {
    return formatAIError(err);
  }
};

// ─────────────────────────────────────────────────────────────
// CAS D'USAGE D : Diagnostic assisté
// ─────────────────────────────────────────────────────────────

export const handleDiagnosis = async ({ userId, user, symptomText, imageUrl = null }) => {
  try {
    let description = symptomText;

    if (imageUrl && process.env.OPENAI_API_KEY) {
      try {
        const imageAnalysis = await analyzeImageWithOpenAI(
          'Décris précisément ce que tu vois sur cette plante ou culture agricole. Y a-t-il des signes de maladie, de ravageur, de stress hydrique ou nutritionnel?',
          imageUrl
        );
        description = `${symptomText ? symptomText + '\n\n' : ''}Analyse de l'image: ${imageAnalysis}`;
      } catch (visionErr) {
        console.warn('[AI] Vision indisponible:', visionErr.message);
      }
    }

    const context = await buildUserContext(userId);
    const contextText = formatContextForPrompt(context, user);
    const messages = buildDiagnosticPrompt(contextText, description);

    const rawResponse = await callLLM(messages, { maxTokens: 1200 });

    return formatAIResponse(rawResponse, 'diagnostic');
  } catch (err) {
    return formatAIError(err);
  }
};

// ─────────────────────────────────────────────────────────────
// CAS D'USAGE E : Lecture de document
// ─────────────────────────────────────────────────────────────

export const handleDocumentRead = async ({ documentContent, documentType, imageUrl = null }) => {
  try {
    let content = documentContent;

    if (imageUrl && process.env.OPENAI_API_KEY) {
      try {
        const extracted = await analyzeImageWithOpenAI(
          'Extrais tout le texte visible et les informations importantes de ce document (montants, dates, noms, produits, quantités).',
          imageUrl
        );
        content = extracted;
      } catch (visionErr) {
        console.warn('[AI] Vision indisponible:', visionErr.message);
      }
    }

    const messages = buildDocumentReadPrompt(content, documentType);
    const rawResponse = await callLLM(messages, { maxTokens: 1024 });

    return formatAIResponse(rawResponse, 'document_read', { documentType });
  } catch (err) {
    return formatAIError(err);
  }
};
