import { SpeechifyClient } from '@speechify/api';

let client = null;

const getSpeechifyClient = () => {
  if (!client) {
    if (!process.env.SPEECHIFY_API_KEY) {
      throw new Error('SPEECHIFY_API_KEY manquant dans .env');
    }
    client = new SpeechifyClient({ apiKey: process.env.SPEECHIFY_API_KEY });
  }
  return client;
};

const VOICE_ID = process.env.SPEECHIFY_VOICE_ID || 'george';

/**
 * Convertit un texte en audio (TTS)
 * @param {string} text - Texte à synthétiser
 * @param {string} voiceId - ID de la voix Speechify
 * @returns {string} Audio en Base64 (MP3)
 */
export const textToSpeech = async (text, voiceId = VOICE_ID) => {
  const speechify = getSpeechifyClient();

  // La réponse contient audio_data en Base64
  const response = await speechify.tts.audio.speech({
    input: text,
    voiceId,
    audioFormat: 'mp3',
    model: 'simba-multilingual',
  });

  return response.audioData; // string Base64
};

/**
 * Vérifie si le service TTS est disponible
 */
export const isTTSAvailable = () => !!process.env.SPEECHIFY_API_KEY;
