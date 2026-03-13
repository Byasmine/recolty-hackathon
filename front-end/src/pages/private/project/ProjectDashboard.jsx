import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Package, TrendingUp, ArrowUp, ArrowDown } from 'lucide-react';

export default function ProjectDashboard() {
    const { t } = useTranslation();

    const stats = [
        {
            label: t('project_dashboard.stats.total_quantity'),
            value: '0',
            unit: t('project_dashboard.stats.units'),
            icon: Package,
            color: 'from-emerald-500 to-teal-600',
        },
        {
            label: t('project_dashboard.stats.global_revenue'),
            value: '0.000',
            unit: 'TND',
            icon: TrendingUp,
            color: 'from-blue-500 to-indigo-600',
        },
        {
            label: t('project_dashboard.stats.max_price'),
            value: '0.000',
            unit: 'TND',
            icon: ArrowUp,
            color: 'from-amber-500 to-orange-600',
        },
        {
            label: t('project_dashboard.stats.min_price'),
            value: '0.000',
            unit: 'TND',
            icon: ArrowDown,
            color: 'from-rose-500 to-red-600',
        },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-xl font-black text-white mb-1">{t('project_dashboard.tabs.dashboard')}</h2>
                <p className="text-slate-500 text-sm font-medium">{t('project_dashboard.dashboard_subtitle')}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="bg-slate-800 rounded-3xl p-6 border border-slate-700/50 hover:border-slate-600 transition-all"
                    >
                        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4 shadow-lg`}>
                            <stat.icon size={22} className="text-white" />
                        </div>
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">{stat.label}</p>
                        <div className="flex items-baseline gap-2">
                            <span className="text-3xl font-black text-white">{stat.value}</span>
                            <span className="text-sm font-bold text-slate-500">{stat.unit}</span>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Placeholder for charts or additional info */}
            <div className="bg-slate-800 rounded-3xl p-8 border border-slate-700/50 text-center">
                <p className="text-slate-500 font-bold text-sm">{t('project_dashboard.no_data')}</p>
            </div>
        </div>
    );
}
