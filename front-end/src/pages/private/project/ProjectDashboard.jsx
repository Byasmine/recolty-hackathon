import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
    Package, TrendingUp, ArrowUp, ArrowDown, Users,
    DollarSign, ClipboardCheck, Wallet, Activity
} from 'lucide-react';

export default function ProjectDashboard() {
    const { t } = useTranslation();
    const { production, employees, transactions, extra, monitoring } = useOutletContext();

    // ── KPI calculations ──────────────────────────────────────────────────
    const totalQty = production.reduce((sum, r) => sum + (parseFloat(r.quantity) || 0), 0);
    const productionUnit = production[0]?.unit || 'unités';
    const productionRevenue = production.reduce((sum, r) => sum + (parseFloat(r.revenue) || 0), 0);
    const prices = production.map(r => parseFloat(r.price) || 0).filter(p => p > 0);
    const maxPrice = prices.length > 0 ? Math.max(...prices) : 0;
    const minPrice = prices.length > 0 ? Math.min(...prices) : 0;

    const empCount = employees.length;
    const totalSalaryMass = employees.reduce((sum, e) => sum + (e.salary || 0), 0);

    const txRevenue = transactions
        .filter(r => r.type === 'revenue')
        .reduce((sum, r) => sum + (parseFloat(r.amount) || 0), 0);
    const txExpense = transactions
        .filter(r => r.type === 'expense')
        .reduce((sum, r) => sum + (parseFloat(r.amount) || 0), 0);
    const extraExpense = extra.reduce((sum, r) => sum + (parseFloat(r.amount) || 0), 0);
    const netProfit = productionRevenue + txRevenue - txExpense - extraExpense - totalSalaryMass;

    const interventionCount = monitoring.length;
    const completedCount = monitoring.filter(r => r.status === 'completed').length;

    const hasData = production.length > 0 || employees.length > 0 || transactions.length > 0 || extra.length > 0 || monitoring.length > 0;

    // ── KPI cards config ──────────────────────────────────────────────────
    const kpiRow1 = [
        {
            label: t('project_dashboard.stats.total_quantity'),
            value: totalQty.toLocaleString('fr-FR', { maximumFractionDigits: 2 }),
            unit: productionUnit,
            icon: Package,
            color: 'from-emerald-500 to-teal-600',
            sub: `${production.length} enregistrement(s)`,
        },
        {
            label: t('project_dashboard.stats.global_revenue'),
            value: productionRevenue.toFixed(3),
            unit: 'MAD',
            icon: TrendingUp,
            color: 'from-blue-500 to-indigo-600',
            sub: `Production brute`,
        },
        {
            label: t('project_dashboard.stats.max_price'),
            value: maxPrice.toFixed(3),
            unit: 'MAD',
            icon: ArrowUp,
            color: 'from-amber-500 to-orange-600',
            sub: prices.length > 0 ? `Prix le plus élevé` : 'Aucune donnée',
        },
        {
            label: t('project_dashboard.stats.min_price'),
            value: minPrice.toFixed(3),
            unit: 'MAD',
            icon: ArrowDown,
            color: 'from-rose-500 to-red-600',
            sub: prices.length > 0 ? `Prix le plus bas` : 'Aucune donnée',
        },
    ];

    const kpiRow2 = [
        {
            label: 'Employés',
            value: empCount.toString(),
            unit: 'pers.',
            icon: Users,
            color: 'from-violet-500 to-purple-600',
            sub: `Masse salariale: ${totalSalaryMass.toFixed(3)} MAD`,
        },
        {
            label: 'Revenu transactions',
            value: txRevenue.toFixed(3),
            unit: 'MAD',
            icon: DollarSign,
            color: 'from-cyan-500 to-sky-600',
            sub: `Dépenses: ${txExpense.toFixed(3)} MAD`,
        },
        {
            label: 'Bénéfice net',
            value: netProfit.toFixed(3),
            unit: 'MAD',
            icon: Wallet,
            color: netProfit >= 0 ? 'from-emerald-500 to-green-600' : 'from-red-500 to-rose-600',
            sub: `Après charges & salaires`,
        },
        {
            label: 'Interventions',
            value: interventionCount.toString(),
            unit: 'total',
            icon: ClipboardCheck,
            color: 'from-slate-500 to-slate-700',
            sub: `${completedCount} terminée(s)`,
        },
    ];

    // ── Recent activity (last 4 records across all tabs) ─────────────────
    const recent = [
        ...production.slice(0, 2).map(r => ({
            label: `Production — ${r.product}`,
            value: `+${r.revenue} MAD`,
            date: r.date,
            color: 'text-brand',
            dot: 'bg-emerald-400',
        })),
        ...employees.slice(0, 2).map(e => ({
            label: `Employé — ${e.name}`,
            value: `${e.salary?.toFixed(3)} MAD`,
            date: '—',
            color: 'text-violet-500',
            dot: 'bg-violet-400',
        })),
        ...transactions.slice(0, 2).map(r => ({
            label: `Transaction — ${r.description || r.type}`,
            value: `${r.type === 'revenue' ? '+' : '-'}${r.amount} MAD`,
            date: r.date,
            color: r.type === 'revenue' ? 'text-brand' : 'text-red-500',
            dot: r.type === 'revenue' ? 'bg-blue-400' : 'bg-red-400',
        })),
        ...extra.slice(0, 1).map(r => ({
            label: `Extra — ${r.description || 'Dépense'}`,
            value: `-${r.amount} MAD`,
            date: r.date,
            color: 'text-amber-500',
            dot: 'bg-amber-400',
        })),
        ...monitoring.slice(0, 1).map(r => ({
            label: `Suivi — ${r.description || r.type}`,
            value: r.status,
            date: r.date,
            color: 'text-slate-500',
            dot: 'bg-slate-400',
        })),
    ]
        .sort((a, b) => (b.date > a.date ? 1 : -1))
        .slice(0, 6);

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-lg font-black text-slate-800 mb-1">{t('project_dashboard.tabs.dashboard')}</h2>
                <p className="text-slate-500 text-sm font-medium">{t('project_dashboard.dashboard_subtitle')}</p>
            </div>

            {/* ── Row 1 : Production ── */}
            <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                    <Package size={12} /> Production
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {kpiRow1.map((stat, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.08 }}
                            className="bg-white rounded-3xl p-6 border border-slate-100 hover:shadow-lg transition-all shadow-sm"
                        >
                            <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4 shadow-lg`}>
                                <stat.icon size={20} className="text-white" />
                            </div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">{stat.label}</p>
                            <div className="flex items-baseline gap-1.5 mb-1">
                                <span className="text-2xl font-black text-slate-800">{stat.value}</span>
                                <span className="text-xs font-bold text-slate-400">{stat.unit}</span>
                            </div>
                            <p className="text-[10px] text-slate-400 font-medium">{stat.sub}</p>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* ── Row 2 : Finance & RH ── */}
            <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                    <Activity size={12} /> Finance & Ressources
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {kpiRow2.map((stat, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.35 + idx * 0.08 }}
                            className="bg-white rounded-3xl p-6 border border-slate-100 hover:shadow-lg transition-all shadow-sm"
                        >
                            <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4 shadow-lg`}>
                                <stat.icon size={20} className="text-white" />
                            </div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">{stat.label}</p>
                            <div className="flex items-baseline gap-1.5 mb-1">
                                <span className={`text-2xl font-black ${stat.label === 'Bénéfice net' ? (netProfit >= 0 ? 'text-brand' : 'text-red-500') : 'text-slate-800'}`}>
                                    {stat.value}
                                </span>
                                <span className="text-xs font-bold text-slate-400">{stat.unit}</span>
                            </div>
                            <p className="text-[10px] text-slate-400 font-medium">{stat.sub}</p>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* ── Recent activity or empty state ── */}
            {hasData ? (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm"
                >
                    <h3 className="text-sm font-black text-slate-700 mb-4 flex items-center gap-2">
                        <Activity size={16} className="text-brand" /> Activité récente
                    </h3>
                    <div className="space-y-3">
                        {recent.map((item, i) => (
                            <div key={i} className="flex items-center gap-3 py-2 border-b border-slate-50 last:border-0">
                                <div className={`w-2 h-2 rounded-full flex-shrink-0 ${item.dot}`} />
                                <span className="flex-1 text-sm font-medium text-slate-600">{item.label}</span>
                                {item.date !== '—' && <span className="text-xs text-slate-400 font-medium">{item.date}</span>}
                                <span className={`text-sm font-black ${item.color}`}>{item.value}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            ) : (
                <div className="bg-white rounded-3xl p-10 border border-slate-100 text-center shadow-sm">
                    <Package size={36} className="mx-auto text-slate-200 mb-3" />
                    <p className="text-slate-400 font-bold text-sm">{t('project_dashboard.no_data')}</p>
                    <p className="text-slate-300 text-xs mt-1">Commencez par ajouter de la production, des employés ou des transactions.</p>
                </div>
            )}
        </div>
    );
}
