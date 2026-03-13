import React from 'react';
import {
    CloudSun, FileDown, TrendingUp,
    Map, Calendar, CheckCircle2,
    Droplets, Thermometer, Wind,
    Users, Briefcase, MessageSquare,
    ChevronRight, ArrowUpRight, Sun
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

// Mock Data for Farmer
const activeProjects = [
    { id: 1, name: 'Parcelle Nord - Blé', status: 'En croissance', health: 'Excellent', area: '15 ha' },
    { id: 2, name: 'Verger Est - Olives', status: 'Irrigation en cours', health: 'Bon', area: '8 ha' },
];

const messages = [
    { id: 1, sender: 'Agence Agricole Tunis', text: 'Le devis pour les semences est prêt.', time: 'il y a 2h' },
    { id: 2, sender: 'Ahmed (Ouvrier)', text: 'La pompe 3 fonctionne à nouveau.', time: 'il y a 5h' },
];

export default function FarmerDashboard() {
    const { t } = useTranslation();
    return (
        <div className="space-y-6">

            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
                <div>
                    <h1 className="text-2xl font-black text-slate-800 tracking-tight">{t('farmer_dashboard.greeting')} 👋</h1>
                    <p className="text-slate-500 font-medium text-sm">{t('farmer_dashboard.subtitle')}</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="bg-white px-4 py-2 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-2 text-slate-600 font-bold text-sm">
                        <Calendar size={16} className="text-brand" />
                        13 Mars, 2026
                    </div>
                </div>
            </div>

            {/* Top Grid: Weather & Quick Stats */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Enhanced Weather Widget */}
                <div className="card-widget col-span-1 lg:col-span-2 bg-gradient-to-br from-emerald-500 to-emerald-600 border-none text-white relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-20 transition-transform group-hover:scale-110 duration-500">
                        <CloudSun size={120} strokeWidth={1} />
                    </div>

                    <div className="relative z-10 flex flex-col md:flex-row justify-between h-full">
                        <div className="space-y-6">
                            <div className="flex items-center gap-2 bg-white/20 w-fit px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md">
                                <Map size={14} /> Béja, Tunisie
                            </div>

                            <div>
                                <div className="text-6xl font-black tracking-tighter">22°C</div>
                                <p className="text-emerald-100 font-bold text-lg mt-1">{t('farmer_dashboard.weather')}</p>
                                <p className="text-emerald-50/70 text-sm">Ressenti 24°C • Humidité 45%</p>
                            </div>

                            <div className="flex gap-6 pt-2">
                                <div className="flex items-center gap-2">
                                    <div className="p-2 bg-white/20 rounded-xl backdrop-blur-md">
                                        <Droplets size={18} />
                                    </div>
                                    <div className="text-xs">
                                        <p className="opacity-70 font-bold">{t('farmer_dashboard.soil_moisture')}</p>
                                        <p className="font-black text-sm">62% (Optimal)</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="p-2 bg-white/20 rounded-xl backdrop-blur-md">
                                        <Wind size={18} />
                                    </div>
                                    <div className="text-xs">
                                        <p className="opacity-70 font-bold">{t('farmer_dashboard.wind')}</p>
                                        <p className="font-black text-sm">12 km/h NE</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 md:mt-0 md:text-right flex flex-col justify-end">
                            <p className="text-emerald-100/80 text-sm font-bold uppercase tracking-widest mb-4">{t('farmer_dashboard.forecast_3_days')}</p>
                            <div className="flex gap-4">
                                {['Sam', 'Dim', 'Lun'].map((day, i) => (
                                    <div key={day} className="bg-white/10 p-3 rounded-2xl backdrop-blur-md text-center min-w-[70px]">
                                        <p className="text-xs font-bold mb-1 opacity-70">{day}</p>
                                        <Sun size={20} className="mx-auto mb-1 text-yellow-300" />
                                        <p className="text-sm font-black">{24 + i}°</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Actions / Labor Stats */}
                <div className="col-span-1 space-y-6">
                    <div className="card-widget flex flex-col justify-between h-full border-t-4 border-brand">
                        <div className="flex justify-between items-start mb-6">
                            <div className="p-3 bg-emerald-50 text-brand rounded-2xl">
                                <Users size={28} />
                            </div>
                            <span className="text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider">{t('farmer_dashboard.active_now')}</span>
                        </div>
                        <div>
                            <h3 className="text-slate-500 font-bold text-xs uppercase tracking-widest mb-1">{t('farmer_dashboard.employees_on_site')}</h3>
                            <div className="text-4xl font-black text-slate-800">12 <span className="text-lg text-slate-400 font-bold">/ 15</span></div>
                        </div>
                        <div className="mt-6 pt-4 border-t border-slate-50 flex justify-between items-center group cursor-pointer">
                            <span className="text-sm font-bold text-brand group-hover:underline">{t('farmer_dashboard.manage_labor')}</span>
                            <ChevronRight size={18} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Middle Grid: Projects & Messages */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* My Projects Summary */}
                <div className="card-widget">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-black text-slate-800 tracking-tight">{t('common.projects')}</h3>
                        <button className="text-xs font-bold text-brand hover:underline flex items-center gap-1">
                            {t('common.learn_more')} <ArrowUpRight size={14} />
                        </button>
                    </div>
                    <div className="space-y-4">
                        {activeProjects.map(project => (
                            <div key={project.id} className="p-4 rounded-2xl border border-slate-100 hover:border-brand/20 hover:bg-slate-50/50 transition-all cursor-pointer group">
                                <div className="flex justify-between items-start mb-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center">
                                            <Briefcase size={20} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-800">{project.name}</h4>
                                            <p className="text-xs text-slate-400 font-medium">{project.area}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-1 text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-wider">
                                        <CheckCircle2 size={10} /> {project.health}
                                    </div>
                                </div>
                                <div className="flex justify-between items-end">
                                    <div className="text-xs text-slate-500">
                                        <span className="font-bold">Statut:</span> {project.status}
                                    </div>
                                    <div className="text-[10px] font-black text-slate-300 uppercase tracking-widest group-hover:text-brand transition-colors">Détails</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Recent Messaging */}
                <div className="card-widget">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-black text-slate-800 tracking-tight">{t('common.messages')}</h3>
                        <div className="relative">
                            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 border-2 border-white rounded-full"></span>
                            <MessageSquare className="text-slate-400" size={20} />
                        </div>
                    </div>
                    <div className="space-y-4">
                        {messages.map(msg => (
                            <div key={msg.id} className="flex gap-4 p-4 rounded-2xl bg-slate-50/50 border border-transparent hover:border-slate-100 transition-all cursor-pointer">
                                <div className="w-12 h-12 rounded-full bg-slate-200 flex-shrink-0 overflow-hidden">
                                    <img
                                        src={`https://ui-avatars.com/api/?name=${msg.sender}&background=random`}
                                        alt={msg.sender}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-start mb-1">
                                        <h4 className="font-bold text-slate-800 text-sm truncate">{msg.sender}</h4>
                                        <span className="text-[10px] text-slate-400 font-medium whitespace-nowrap">{msg.time}</span>
                                    </div>
                                    <p className="text-xs text-slate-500 line-clamp-1">{msg.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="w-full mt-6 py-3 rounded-2xl bg-slate-50 text-slate-600 font-bold text-sm hover:bg-slate-100 transition-all">
                        Ouvrir la messagerie
                    </button>
                </div>

            </div>

            {/* Bottom Section: Market Trends / Quick Info */}
            <div className="card-widget bg-slate-900 border-none text-white p-8">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="space-y-4 text-center md:text-left">
                        <h3 className="text-2xl font-black tracking-tight">Besoin d'aide sur le terrain ?</h3>
                        <p className="text-slate-400 text-sm max-w-sm">Contactez votre agence référente ou demandez une expertise pour optimiser votre prochaine récolte.</p>
                    </div>
                    <div className="flex gap-4">
                        <button className="px-6 py-3 bg-white text-slate-900 rounded-2xl font-black text-sm hover:bg-slate-50 transition-all shadow-xl shadow-white/5">
                            Contacter l'expert
                        </button>
                        <button className="px-6 py-3 bg-brand text-white rounded-2xl font-black text-sm hover:bg-emerald-600 transition-all shadow-xl shadow-brand/20">
                            Nouveaux projets
                        </button>
                    </div>
                </div>
            </div>

        </div>
    );
}
