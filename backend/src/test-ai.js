/**
 * Test rapide du module IA (sans HTTP, sans token JWT)
 * Usage: node src/test-ai.js
 *
 * Pré-requis: GROQ_API_KEY dans .env
 */
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env') });

import connectDB from './config/db.js';
import { handleChat, handleDashboardSummary } from './services/ai/aiOrchestrator.js';

async function testAI() {
  console.log('--- Test Module IA Recolty ---\n');

  // Vérification clé API
  if (!process.env.GROQ_API_KEY) {
    console.error('GROQ_API_KEY manquant dans .env');
    console.error('Obtenez une clé gratuite sur: https://console.groq.com\n');
    process.exit(1);
  }
  console.log('Clé GROQ : OK\n');

  // Connexion MongoDB (pour le contexte utilisateur)
  await connectDB();
  console.log('MongoDB : connecté\n');

  // Faux utilisateur de test (sans enregistrer en base)
  const fakeUser = {
    _id: '000000000000000000000001',
    fullName: 'Ahmed Agriculteur',
    role: 'agriculteur',
  };

  // ── Test 1 : Chat simple sans contexte DB ──────────────────
  console.log('Test 1 — Chat IA simple...');
  const chatResult = await handleChat({
    userId: fakeUser._id,
    user: fakeUser,
    message: 'Bonjour, quels sont tes conseils généraux pour optimiser une culture de tomates en Tunisie?',
    history: [],
  });

  if (chatResult.success) {
    console.log('Réponse IA:\n');
    console.log(chatResult.response);
    console.log('\n' + '─'.repeat(60) + '\n');
  } else {
    console.error('Erreur chat:', chatResult.error);
  }

  // ── Test 2 : Résumé Dashboard (contexte DB vide = normal) ──
  // console.log('Test 2 — Résumé Dashboard...');
  // const dashResult = await handleDashboardSummary({
  //   userId: fakeUser._id,
  //   user: fakeUser,
  // });

  // if (dashResult.success) {
  //   console.log('Résumé IA:\n');
  //   console.log(dashResult.response);
  //   console.log('\n' + '─'.repeat(60) + '\n');
  // } else {
  //   console.error('Erreur dashboard:', dashResult.error);
  // }

  console.log('--- Tests terminés ---');
  process.exit(0);
}

testAI().catch((err) => {
  console.error('Erreur fatale:', err.message);
  process.exit(1);
});
