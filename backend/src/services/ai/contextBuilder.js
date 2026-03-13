import Project from '../../models/Project.js';
import Production from '../../models/Production.js';
import Transaction from '../../models/Transaction.js';
import Employee from '../../models/Employee.js';
import Activity from '../../models/Activity.js';

/**
 * Construit le contexte métier d'un utilisateur pour l'injecter dans le prompt IA
 * @param {string} userId
 * @param {string|null} projectId - Optionnel : restreindre à un seul projet
 * @returns {Object} contexte formaté
 */
export const buildUserContext = async (userId, projectId = null) => {
  const context = {};

  // Récupération des projets
  const projectQuery = { owner: userId };
  if (projectId) projectQuery._id = projectId;

  const projects = await Project.find(projectQuery).lean();
  context.projects = projects.map((p) => ({
    id: p._id,
    nom: p.name,
    culture: p.cultureType,
    surface: p.surface,
    statut: p.status,
    debut: p.startDate,
  }));

  if (projects.length === 0) return context;

  const projectIds = projects.map((p) => p._id);

  // Résumé financier (30 derniers jours)
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const transactions = await Transaction.find({
    project: { $in: projectIds },
    date: { $gte: thirtyDaysAgo },
  }).lean();

  const revenus = transactions
    .filter((t) => t.type === 'revenu')
    .reduce((sum, t) => sum + t.amount, 0);
  const depenses = transactions
    .filter((t) => t.type === 'depense')
    .reduce((sum, t) => sum + t.amount, 0);

  context.finances = {
    periode: '30 derniers jours',
    revenus,
    depenses,
    benefice: revenus - depenses,
    nombreTransactions: transactions.length,
  };

  // Production récente (30 derniers jours)
  const productions = await Production.find({
    project: { $in: projectIds },
    date: { $gte: thirtyDaysAgo },
  }).lean();

  context.production = productions.map((p) => ({
    produit: p.product,
    quantite: `${p.quantity} ${p.unit}`,
    prix: p.price,
    date: p.date,
  }));

  // Employés actifs
  const employees = await Employee.find({
    project: { $in: projectIds },
    status: 'actif',
  }).lean();

  context.employes = {
    total: employees.length,
    details: employees.map((e) => ({
      nom: e.fullName,
      poste: e.poste,
      joursTravailes: e.daysWorked,
      avances: e.advances,
    })),
  };

  // Activités récentes (14 derniers jours)
  const fourteenDaysAgo = new Date();
  fourteenDaysAgo.setDate(fourteenDaysAgo.getDate() - 14);

  const activities = await Activity.find({
    $or: [{ project: { $in: projectIds } }, { author: userId }],
    date: { $gte: fourteenDaysAgo },
  })
    .sort({ date: -1 })
    .limit(10)
    .lean();

  context.activitesRecentes = activities.map((a) => ({
    type: a.activityType,
    titre: a.title,
    description: a.description,
    date: a.date,
  }));

  return context;
};

/**
 * Formate le contexte en texte lisible pour le prompt
 * @param {Object} context
 * @param {Object} user - Données basiques de l'utilisateur
 * @returns {string}
 */
export const formatContextForPrompt = (context, user) => {
  const lines = [];

  lines.push(`## Profil utilisateur`);
  lines.push(`- Nom: ${user.fullName}`);
  lines.push(`- Rôle: ${user.role}`);
  lines.push('');

  if (context.projects?.length) {
    lines.push(`## Projets agricoles (${context.projects.length})`);
    context.projects.forEach((p) => {
      lines.push(
        `- ${p.nom} | Culture: ${p.culture || 'N/A'} | Surface: ${p.surface || 'N/A'} ha | Statut: ${p.statut}`
      );
    });
    lines.push('');
  }

  if (context.finances) {
    const f = context.finances;
    lines.push(`## Finances (${f.periode})`);
    lines.push(`- Revenus: ${f.revenus} DT`);
    lines.push(`- Dépenses: ${f.depenses} DT`);
    lines.push(`- Bénéfice net: ${f.benefice} DT`);
    lines.push('');
  }

  if (context.production?.length) {
    lines.push(`## Production récente`);
    context.production.forEach((p) => {
      lines.push(`- ${p.produit}: ${p.quantite}${p.prix ? ` à ${p.prix} DT` : ''}`);
    });
    lines.push('');
  }

  if (context.employes) {
    lines.push(`## Employés actifs: ${context.employes.total}`);
    context.employes.details.forEach((e) => {
      lines.push(`- ${e.nom} (${e.poste || 'N/A'}) — ${e.joursTravailes} jours, avances: ${e.avances} DT`);
    });
    lines.push('');
  }

  if (context.activitesRecentes?.length) {
    lines.push(`## Activités récentes (14 derniers jours)`);
    context.activitesRecentes.forEach((a) => {
      lines.push(`- [${a.type}] ${a.titre || a.description || 'Activité'} — ${new Date(a.date).toLocaleDateString('fr-FR')}`);
    });
  }

  return lines.join('\n');
};
