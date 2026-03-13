import { verifyToken } from '../utils/jwt.js';
import User from '../models/User.js';

/**
 * Middleware JWT — protège les routes privées
 * Attache req.user (sans mot de passe) si token valide
 */
const auth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, error: 'Token manquant ou invalide' });
    }

    const token = authHeader.split(' ')[1];
    const decoded = verifyToken(token);

    const user = await User.findById(decoded.userId).select('-password');
    if (!user || !user.isActive) {
      return res.status(401).json({ success: false, error: 'Utilisateur introuvable ou désactivé' });
    }

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ success: false, error: 'Token invalide ou expiré' });
  }
};

export default auth;
