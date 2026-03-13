import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'recolty-dev-secret';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

/**
 * Génère un token JWT pour l'utilisateur
 * @param {Object} payload - Données à inclure (ex: { userId, phoneNumber, role })
 * @returns {string} Token JWT
 */
export const generateToken = (payload) => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
};

/**
 * Vérifie et décode un token JWT
 * @param {string} token - Token JWT
 * @returns {Object} Payload décodé
 * @throws {Error} Si le token est invalide ou expiré
 */
export const verifyToken = (token) => {
  return jwt.verify(token, JWT_SECRET);
};
