/**
 * Test rapide du module IA (sans HTTP, sans token JWT)
 * Usage: node src/test-ai.js
 *
 * Pré-requis: GROQ_API_KEY dans .env
 * Optionnel: SPEECHIFY_API_KEY pour le test audio (TTS)
 */
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env') });

import connectDB from './config/db.js';
import { handleChat, handleDashboardSummary } from './services/ai/aiOrchestrator.js';

const AUDIO_OUTPUT_PATH = path.resolve(__dirname, '../response.wav');

async function testAI() {
  console.log('--- Test Module IA Recolty ---\n');

  if (!process.env.GROQ_API_KEY) {
    console.error('GROQ_API_KEY manquant dans .env');
    process.exit(1);
  }
  console.log('Clé GROQ : OK');

  if (process.env.GROQ_API_KEY) {
    console.log('TTS : Groq (même clé) — test audio activé\n');
  } else if (process.env.SPEECHIFY_API_KEY || process.env.OPENAI_API_KEY) {
    console.log('TTS : Speechify ou OpenAI — test audio activé\n');
  } else {
    console.log('Aucune clé TTS — réponse texte uniquement\n');
  }

  await connectDB();
  console.log('MongoDB : connecté\n');

  const fakeUser = {
    _id: '000000000000000000000001',
    fullName: 'Ahmed Agriculteur',
    role: 'agriculteur',
  };

  // ── Test 1 : Chat simple (texte) ─────────────────────────────
  console.log('Test 1 — Chat IA (texte)...');
  const chatResult = await handleChat({
    userId: fakeUser._id,
    user: fakeUser,
    message: 'Bonjour, en une phrase : quel est ton meilleur conseil pour un agriculteur en Tunisie ?',
    history: [],
  });

  if (chatResult.success) {
    console.log('Réponse IA:\n');
    console.log(chatResult.response);
    console.log('\n' + '─'.repeat(60) + '\n');
  } else {
    console.error('Erreur chat:', chatResult.error);
  }

  // ── Test 2 : Chat avec réponse audio (TTS) ─────────────────
  console.log('Test 2 — Chat IA avec audio (TTS)...');
  const voiceResult = await handleChat({
    userId: fakeUser._id,
    user: fakeUser,
    message: "En une seule phrase courte, donne le conseil numéro 1 pour l'irrigation des tomates.",
    history: [],
    withVoiceResponse: true,
  });

  if (voiceResult.success) {
    console.log('Réponse IA (texte):\n');
    console.log(voiceResult.response);
    if (voiceResult.audioBase64) {
      fs.writeFileSync(AUDIO_OUTPUT_PATH, Buffer.from(voiceResult.audioBase64, 'base64'));
      console.log('\n✅ Audio enregistré :', AUDIO_OUTPUT_PATH);
      console.log('   Ouvre ce fichier pour écouter la réponse.\n');
    } else {
      console.log('\n⚠️ Pas d’audio (Groq/Speechify/OpenAI TTS indisponible).\n');
    }
  } else {
    console.error('Erreur:', voiceResult.error);
  }

  console.log('--- Tests terminés ---');
  process.exit(0);
}

testAI().catch((err) => {
  console.error('Erreur fatale:', err.message);
  process.exit(1);
});
