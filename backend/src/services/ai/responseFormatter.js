/**
 * Formate et structure les réponses IA avant envoi au client
 */

/**
 * Formate une réponse IA standard
 * @param {string} rawText - Texte brut de la réponse LLM
 * @param {string} useCase - Cas d'usage (chat, dashboard, recommendations, diagnostic, document)
 * @param {Object} meta - Métadonnées additionnelles
 * @returns {Object}
 */
export const formatAIResponse = (rawText, useCase = 'chat', meta = {}) => {
  return {
    success: true,
    useCase,
    response: rawText.trim(),
    timestamp: new Date().toISOString(),
    ...meta,
  };
};

/**
 * Formate une erreur IA (avec message utilisateur friendly)
 * @param {Error} error
 * @param {string} fallbackMessage
 * @returns {Object}
 */
export const formatAIError = (error, fallbackMessage = null) => {
  console.error('[AI Error]', error.message);

  const userMessage =
    fallbackMessage ||
    "Je rencontre une difficulté temporaire. Veuillez réessayer dans quelques instants.";

  return {
    success: false,
    error: userMessage,
    timestamp: new Date().toISOString(),
  };
};
