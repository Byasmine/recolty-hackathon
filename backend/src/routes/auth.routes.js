import { Router } from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import { generateToken } from '../utils/jwt.js';

const router = Router();

/**
 * POST /api/auth/dev-login
 * Crée (ou récupère) un utilisateur de démonstration et retourne un JWT.
 * Utilisé pendant le développement / hackathon quand l'UI auth n'est pas encore prête.
 */
router.post('/dev-login', async (req, res) => {
  try {
    const { phoneNumber, fullName, role } = req.body;

    const phone = phoneNumber || '+21698000001';
    const name  = fullName   || 'Ahmed Demo';
    const r     = role       || 'agriculteur';

    let user = await User.findOne({ phoneNumber: phone });

    if (!user) {
      const hash = await bcrypt.hash('demo1234', 10);
      user = await User.create({
        phoneNumber: phone,
        fullName: name,
        password: hash,
        role: r,
        isActive: true,
        isPhoneVerified: true,
      });
    }

    const token = generateToken({ userId: user._id, role: user.role });

    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        phoneNumber: user.phoneNumber,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * POST /api/auth/login
 * Authentification réelle : numéro + mot de passe
 */
router.post('/login', async (req, res) => {
  try {
    const { phoneNumber, password } = req.body;

    if (!phoneNumber || !password) {
      return res.status(400).json({ success: false, error: 'Numéro et mot de passe requis' });
    }

    const user = await User.findOne({ phoneNumber }).select('+password');
    if (!user) {
      return res.status(401).json({ success: false, error: 'Numéro ou mot de passe incorrect' });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ success: false, error: 'Numéro ou mot de passe incorrect' });
    }

    if (!user.isActive) {
      return res.status(403).json({ success: false, error: 'Compte désactivé' });
    }

    const token = generateToken({ userId: user._id, role: user.role });

    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        phoneNumber: user.phoneNumber,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
