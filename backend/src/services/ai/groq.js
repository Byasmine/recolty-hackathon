import Groq from 'groq-sdk';

let client = null;

const getGroqClient = () => {
  if (!client) {
    if (!process.env.GROQ_API_KEY) {
      throw new Error('GROQ_API_KEY manquant dans .env');
    }
    client = new Groq({ apiKey: process.env.GROQ_API_KEY });
  }
  return client;
};

/**
 * Appel LLM via Groq
 * @param {Array} messages - Historique de messages [{role, content}]
 * @param {Object} options
 * @returns {string} Texte de la réponse
 */
export const chatWithGroq = async (messages, options = {}) => {
  const groq = getGroqClient();

  const completion = await groq.chat.completions.create({
    model: options.model || 'openai/gpt-oss-20b',
    messages,
    temperature: options.temperature ?? 0.7,
    max_tokens: options.maxTokens || 1024,
  });

  return completion.choices[0]?.message?.content || '';
};

/**
 * Transcription audio → texte via Whisper (Groq)
 * @param {Buffer|ReadStream} audioBuffer
 * @param {string} filename
 * @returns {string} Texte transcrit
 */
export const transcribeWithGroq = async (audioBuffer, filename = 'audio.webm') => {
  const groq = getGroqClient();

  const transcription = await groq.audio.transcriptions.create({
    file: new File([audioBuffer], filename),
    model: 'whisper-large-v3-turbo',
    language: 'fr',
    response_format: 'text',
  });

  return transcription;
};
