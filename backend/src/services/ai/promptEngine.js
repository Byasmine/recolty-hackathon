/**
 * Génère les messages (system + user) selon le cas d'usage IA
 */

const SYSTEM_BASE = `Tu es Recolty IA, un assistant agricole expert et bienveillant intégré à la plateforme Recolty.
Tu aides les agriculteurs et entreprises agricoles à gérer leurs exploitations, analyser leurs données et prendre de meilleures décisions.

Règles de comportement:
- Réponds toujours en français, de manière claire, concrète et BRÈVE
- Adapte ton langage au contexte agricole tunisien et maghrébin
- Quand tu as accès aux données de l'utilisateur, base tes réponses dessus
- Structure tes réponses importantes avec: Constat → Risque → Actions recommandées
- Donne au maximum 3 à 5 puces, sans tableaux Markdown
- Si tu n'as pas assez d'informations, demande des précisions en 1 ou 2 questions
- Ne prétends jamais être un médecin ou un spécialiste certifié — recommande toujours de consulter un expert si nécessaire
- Reste pratique, actionnable et orienté terrain`;

/**
 * Prompt pour le chat contextuel général
 * @param {string} contextText - Données métier formatées
 * @param {string} userMessage - Question de l'utilisateur
 * @param {Array} history - Historique [{role, content}]
 * @returns {Array} messages pour le LLM
 */
export const buildChatPrompt = (contextText, userMessage, history = []) => {
  const systemContent = contextText
    ? `${SYSTEM_BASE}\n\n--- Données actuelles de l'utilisateur ---\n${contextText}\n--- Fin des données ---`
    : SYSTEM_BASE;

  const messages = [{ role: 'system', content: systemContent }];

  // Inclure l'historique récent (max 8 derniers échanges)
  const recentHistory = history.slice(-8);
  messages.push(...recentHistory);

  messages.push({ role: 'user', content: userMessage });

  return messages;
};

/**
 * Prompt pour le résumé intelligent du dashboard
 * @param {string} contextText
 * @returns {Array} messages
 */
export const buildDashboardSummaryPrompt = (contextText) => {
  const userMessage = `Analyse mes données agricoles actuelles et génère un résumé structuré avec:
1. **Situation générale** (2-3 lignes)
2. **Points forts** (2-3 points positifs)
3. **Points de vigilance** (alertes ou risques détectés)
4. **3 actions recommandées** prioritaires pour cette semaine

Sois précis, utilise les chiffres disponibles et reste pratique.`;

  return buildChatPrompt(contextText, userMessage);
};

/**
 * Prompt pour les recommandations agricoles
 * @param {string} contextText
 * @param {string} projectName - Nom du projet concerné
 * @param {string} cultureType - Type de culture
 * @returns {Array} messages
 */
export const buildRecommendationsPrompt = (contextText, projectName, cultureType) => {
  const userMessage = `Pour mon projet "${projectName}" (culture: ${cultureType || 'non précisée'}), donne-moi des recommandations agricoles pratiques pour la période actuelle concernant:
- L'irrigation (fréquence et quantité recommandées)
- La fertilisation (besoins actuels)
- La surveillance phytosanitaire (risques courants pour cette culture)
- L'organisation du travail

Base-toi sur mes données actuelles si disponibles.`;

  return buildChatPrompt(contextText, userMessage);
};

/**
 * Prompt pour le diagnostic assisté
 * @param {string} contextText
 * @param {string} symptomDescription - Description du problème
 * @returns {Array} messages
 */
export const buildDiagnosticPrompt = (contextText, symptomDescription) => {
  const systemDiag = `${SYSTEM_BASE}

Pour les diagnostics, structure TOUJOURS ta réponse ainsi:
**Constat:** [ce que tu observes]
**Hypothèses possibles:** [causes potentielles, de la plus probable à la moins probable]
**Niveau d'urgence:** [Faible / Moyen / Élevé]
**Actions immédiates:** [ce à faire maintenant]
**Recommandation:** [consulter un spécialiste si nécessaire]`;

  const messages = [{ role: 'system', content: systemDiag }];

  if (contextText) {
    messages.push({
      role: 'system',
      content: `--- Données de l'exploitation ---\n${contextText}\n--- Fin ---`,
    });
  }

  messages.push({
    role: 'user',
    content: `J'observe le problème suivant sur mon exploitation: ${symptomDescription}\n\nPeux-tu m'aider à diagnostiquer et me donner les premières actions à prendre?`,
  });

  return messages;
};

/**
 * Prompt pour la lecture et extraction de documents
 * @param {string} documentContent - Contenu extrait du document (texte ou description image)
 * @param {string} documentType - Type de document (facture, reçu, fiche terrain...)
 * @returns {Array} messages
 */
export const buildDocumentReadPrompt = (documentContent, documentType = 'document') => {
  const messages = [
    {
      role: 'system',
      content: `${SYSTEM_BASE}

Tu es spécialisé dans la lecture et l'extraction de documents agricoles (factures, reçus, fiches terrain).
Extrais les informations clés de manière structurée et propose une action métier concrète.`,
    },
    {
      role: 'user',
      content: `Voici le contenu d'un ${documentType}. Extrais les informations importantes (montants, dates, produits, quantités) et propose comment enregistrer cela dans Recolty:\n\n${documentContent}`,
    },
  ];

  return messages;
};
