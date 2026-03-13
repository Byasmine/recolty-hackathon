import Groq from 'groq-sdk';
import { SpeechifyClient } from '@speechify/api';
import OpenAI from 'openai';

let groqClient = null;
let speechifyClient = null;
let openaiClient = null;

const getGroqClient = () => {
  if (!groqClient && process.env.GROQ_API_KEY) {
    groqClient = new Groq({ apiKey: process.env.GROQ_API_KEY });
  }
  return groqClient;
};

const getSpeechifyClient = () => {
  if (!speechifyClient) {
    const token = process.env.SPEECHIFY_API_KEY || process.env.SPEECHIFY_TOKEN;
    if (!token) return null;
    speechifyClient = new SpeechifyClient({ token });
  }
  return speechifyClient;
};

const getOpenAIClient = () => {
  if (!openaiClient && process.env.OPENAI_API_KEY) {
    openaiClient = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }
  return openaiClient;
};

const VOICE_ID = process.env.SPEECHIFY_VOICE_ID || 'george';
const GROQ_TTS_MODEL = process.env.GROQ_TTS_MODEL || 'canopylabs/orpheus-v1-english';
const GROQ_TTS_VOICE = process.env.GROQ_TTS_VOICE || 'hannah';

/**
 * TTS via Groq (Orpheus / PlayAI)
 * @returns {string|null} Base64 MP3 ou null si erreur
 */
const textToSpeechGroq = async (text) => {
  const client = getGroqClient();
  if (!client) return null;
  const response = await client.audio.speech.create({
    model: GROQ_TTS_MODEL,
    voice: GROQ_TTS_VOICE,
    input: text,
    response_format: 'wav',
  });
  const buffer = Buffer.from(await response.arrayBuffer());
  return buffer.toString('base64');
};

/**
 * TTS via Speechify
 * @returns {string|null} Base64 MP3 ou null si erreur
 */
const textToSpeechSpeechify = async (text, voiceId = VOICE_ID) => {
  const client = getSpeechifyClient();
  if (!client) return null;
  const response = await client.tts.audio.speech({
    input: text,
    voiceId,
    audioFormat: 'mp3',
    model: 'simba-multilingual',
  });
  return response.audioData;
};

/**
 * TTS via OpenAI (fallback)
 * @returns {string|null} Base64 MP3 ou null si erreur
 */
const textToSpeechOpenAI = async (text) => {
  const client = getOpenAIClient();
  if (!client) return null;
  const response = await client.audio.speech.create({
    model: 'tts-1',
    voice: 'nova',
    input: text,
  });
  const buffer = Buffer.from(await response.arrayBuffer());
  return buffer.toString('base64');
};

/**
 * Convertit un texte en audio (TTS)
 * Ordre : Groq → Speechify → OpenAI
 * @param {string} text - Texte à synthétiser
 * @param {string} voiceId - ID de la voix Speechify (utilisé seulement si Speechify)
 * @returns {string} Audio en Base64 (MP3)
 */
export const textToSpeech = async (text, voiceId = VOICE_ID) => {
  // 1. Groq (même clé que le LLM)
  if (getGroqClient()) {
    try {
      const base64 = await textToSpeechGroq(text);
      if (base64) return base64;
    } catch (err) {
      console.warn('[AI] TTS Groq échoué:', err.message);
    }
  }

  // 2. Speechify
  if (getSpeechifyClient()) {
    try {
      const base64 = await textToSpeechSpeechify(text, voiceId);
      if (base64) return base64;
    } catch (err) {
      console.warn('[AI] TTS Speechify échoué:', err.message);
    }
  }

  // 3. OpenAI
  if (getOpenAIClient()) {
    try {
      const base64 = await textToSpeechOpenAI(text);
      if (base64) return base64;
    } catch (err) {
      console.warn('[AI] TTS OpenAI échoué:', err.message);
    }
  }

  throw new Error('Aucun service TTS disponible (GROQ_API_KEY, Speechify ou OPENAI_API_KEY)');
};

/**
 * Vérifie si au moins un service TTS est disponible
 */
export const isTTSAvailable = () => {
  return !!(
    process.env.GROQ_API_KEY ||
    process.env.SPEECHIFY_API_KEY ||
    process.env.SPEECHIFY_TOKEN ||
    process.env.OPENAI_API_KEY
  );
};
