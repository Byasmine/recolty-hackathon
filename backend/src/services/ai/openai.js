import OpenAI from 'openai';

let client = null;

const getOpenAIClient = () => {
  if (!client) {
    if (!process.env.OPENAI_API_KEY) {
      throw new Error('OPENAI_API_KEY manquant dans .env');
    }
    client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }
  return client;
};

/**
 * Appel LLM via OpenAI (fallback)
 * @param {Array} messages - [{role, content}]
 * @param {Object} options
 * @returns {string} Texte de la réponse
 */
export const chatWithOpenAI = async (messages, options = {}) => {
  const openai = getOpenAIClient();

  const completion = await openai.chat.completions.create({
    model: options.model || 'gpt-4o-mini',
    messages,
    temperature: options.temperature ?? 0.7,
    max_tokens: options.maxTokens || 1024,
  });

  return completion.choices[0]?.message?.content || '';
};

/**
 * Transcription audio → texte via OpenAI Whisper
 * @param {Buffer} audioBuffer
 * @param {string} filename
 * @returns {string} Texte transcrit
 */
export const transcribeWithOpenAI = async (audioBuffer, filename = 'audio.webm') => {
  const openai = getOpenAIClient();

  const file = new File([audioBuffer], filename);
  const transcription = await openai.audio.transcriptions.create({
    file,
    model: 'whisper-1',
    language: 'fr',
    response_format: 'text',
  });

  return transcription;
};

/**
 * Analyse d'image via OpenAI Vision (diagnostic, document)
 * @param {string} prompt
 * @param {string} imageUrl - URL Cloudinary ou base64
 * @returns {string} Texte de la réponse
 */
export const analyzeImageWithOpenAI = async (prompt, imageUrl) => {
  const openai = getOpenAIClient();

  const completion = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'user',
        content: [
          { type: 'text', text: prompt },
          { type: 'image_url', image_url: { url: imageUrl } },
        ],
      },
    ],
    max_tokens: 1024,
  });

  return completion.choices[0]?.message?.content || '';
};
