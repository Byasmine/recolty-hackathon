/**
 * Script de test : connexion MongoDB + modèles + JWT
 * Lancer avec : node src/test-setup.js
 */
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env') });

import connectDB from './config/db.js';
import { generateToken, verifyToken } from './utils/jwt.js';
import { User } from './models/index.js';

async function test() {
  console.log('--- Test Recolty (DB + JWT) ---\n');

  if (!process.env.MONGODB_URI) {
    console.error('MONGODB_URI manquant dans .env (ou fichier .env non chargé).');
    console.error('Assurez-vous que backend/.env existe et contient: MONGODB_URI=mongodb+srv://...');
    process.exit(1);
  }
  const isAtlas = process.env.MONGODB_URI.includes('mongodb+srv');
  console.log('URI MongoDB:', isAtlas ? 'Atlas (mongodb+srv)' : 'autre\n');

  // 1. Connexion MongoDB
  try {
    await connectDB();
    console.log('1. MongoDB : connexion OK\n');
  } catch (err) {
    console.error('1. MongoDB : ERREUR -', err.message);
    console.log('\nAssurez-vous que MongoDB tourne (ex: docker-compose up -d mongodb)');
    process.exit(1);
  }

  // 2. Test JWT
  try {
    const payload = { userId: 'test123', phoneNumber: '+21612345678', role: 'agriculteur' };
    const token = generateToken(payload);
    const decoded = verifyToken(token);
    console.log('2. JWT : génération et vérification OK');
    console.log('   Payload décodé:', decoded.phoneNumber, decoded.role, '(exp:', new Date(decoded.exp * 1000).toISOString(), ')\n');
  } catch (err) {
    console.error('2. JWT : ERREUR -', err.message);
    process.exit(1);
  }

  // 3. Test modèle User (sans sauvegarder)
  try {
    const testUser = new User({
      phoneNumber: '+21698765432',
      fullName: 'Test Agriculteur',
      password: 'password123',
      role: 'agriculteur',
    });
    await testUser.validate();
    console.log('3. Modèle User : validation OK\n');
  } catch (err) {
    console.error('3. Modèle User : ERREUR -', err.message);
    process.exit(1);
  }

  console.log('--- Tous les tests sont passés. ---');
  process.exit(0);
}

test();
