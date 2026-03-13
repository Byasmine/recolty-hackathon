import React, { useState } from 'react';
import {
    User, Mail, Phone, MapPin, Shield, Bell,
    Camera, Save, Lock, ChevronRight, CheckCircle2,
    Briefcase, Award, Zap, Globe
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Account() {
    const { t } = useTranslation();
    const userRole = localStorage.getItem('userRole') || 'farmer';
    const [isSaving, setIsSaving] = useState(false);
    const [saved, setSaved] = useState(false);

    const handleSave = () => {
        setIsSaving(true);
        setTimeout(() => {
            setIsSaving(false);
            setSaved(true);
            setTimeout(() => setSaved(false), 3000);
        }, 1500);
    };

    return (
        <div className="max-w-5xl mx-auto space-y-10 pb-20 animate-in fade-in duration-700">
            {/* Premium Header with Background Accent */}
            <div className="relative p-10 rounded-[40px] overflow-hidden bg-slate-900 shadow-2xl shadow-slate-200">
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand/10 rounded-full blur-3xl -mr-20 -mt-20 animate-pulse"></div>
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-500/5 rounded-full blur-2xl -ml-20 -mb-20"></div>

                <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
                        <div className="relative">
                            <div className="absolute -inset-1 bg-gradient-to-tr from-brand to-emerald-400 rounded-full blur opacity-40 animate-pulse"></div>
                            <img
                                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                                alt="Avatar"
                                className="relative w-32 h-32 rounded-full object-cover border-4 border-white/10 shadow-2xl"
                            />
                            <button className="absolute bottom-1 right-1 p-2.5 bg-brand text-white rounded-2xl shadow-xl hover:scale-110 active:scale-95 transition-all ring-4 ring-slate-900">
                                <Camera size={18} />
                            </button>
                        </div>
                        <div className="space-y-2">
                            <h1 className="text-3xl font-black text-white tracking-tight">Mohamed Ali</h1>
                            <div className="flex flex-wrap justify-center md:justify-start gap-3">
                                <span className="px-4 py-1.5 bg-white/10 text-brand rounded-full text-[10px] font-black uppercase tracking-widest backdrop-blur-md border border-white/5">
                                    {userRole === 'farmer' ? t('common.farmer') || 'Agriculteur' : t('common.admin') || 'Directeur Agence'}
                                </span>
                                <span className="px-4 py-1.5 bg-emerald-500/10 text-emerald-400 rounded-full text-[10px] font-black uppercase tracking-widest backdrop-blur-md border border-emerald-500/20 flex items-center gap-2">
                                    <Shield size={12} /> Compte Vérifié
                                </span>
                            </div>
                            <p className="text-slate-400 text-sm font-medium">Membre depuis Janvier 2025 • Béja, Tunisie</p>
                        </div>
                    </div>

                    <button
                        onClick={handleSave}
                        disabled={isSaving}
                        className={`min-w-[180px] px-8 py-4 rounded-2xl font-black text-sm transition-all flex items-center justify-center gap-3 ${saved ? 'bg-emerald-500 text-white' : 'bg-brand text-white hover:bg-emerald-400 hover:shadow-emerald-500/40'
                            } shadow-xl shadow-brand/20 active:scale-95 disabled:opacity-70`}
                    >
                        {isSaving ? (
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        ) : saved ? (
                            <><CheckCircle2 size={20} /> {t('account.saved_success') || 'Enregistré'}</>
                        ) : (
                            <><Save size={20} /> {t('account.save_changes')}</>
                        )}
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Left Side: Navigation & Quick Info */}
                <div className="lg:col-span-4 space-y-8">
                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm text-center space-y-2 hover:border-brand/30 transition-colors">
                            <div className="mx-auto w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
                                <Briefcase size={20} />
                            </div>
                            <p className="text-2xl font-black text-slate-800">12</p>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Projets</p>
                        </div>
                        <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm text-center space-y-2 hover:border-brand/30 transition-colors">
                            <div className="mx-auto w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
                                <Award size={20} />
                            </div>
                            <p className="text-2xl font-black text-slate-800">8</p>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Badges</p>
                        </div>
                    </div>

                    {/* Features Card */}
                    <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm space-y-6">
                        <h4 className="text-xs font-black text-slate-300 uppercase tracking-widest px-1">Votre Impact</h4>
                        <div className="space-y-6">
                            {[
                                { icon: Zap, label: 'Efficacité', value: '85%', color: 'text-yellow-500', bg: 'bg-yellow-50' },
                                { icon: Globe, label: 'Durabilité', value: 'Niveau 3', color: 'text-blue-500', bg: 'bg-blue-50' },
                            ].map((item, i) => (
                                <div key={i} className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className={`p-2.5 ${item.bg} ${item.color} rounded-xl`}>
                                            <item.icon size={18} />
                                        </div>
                                        <span className="font-bold text-slate-600 text-sm">{item.label}</span>
                                    </div>
                                    <span className="font-black text-slate-800 text-sm">{item.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-emerald-50 p-8 rounded-[32px] border border-emerald-100 space-y-3">
                        <div className="flex items-center gap-2 text-emerald-600">
                            <Shield size={18} />
                            <span className="font-black text-xs uppercase tracking-widest">Sécurité Maximale</span>
                        </div>
                        <p className="text-[11px] text-emerald-600/70 font-bold leading-relaxed">
                            Recolty utilise la biométrie et le cryptage AES-256 pour sécuriser vos données agricoles et financières.
                        </p>
                    </div>
                </div>

                {/* Right Side: Tabbed Content (General Info) */}
                <div className="lg:col-span-8 space-y-10">
                    <section className="bg-white p-10 rounded-[40px] border border-slate-100 shadow-xl shadow-slate-200/50 space-y-8">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-brand text-white rounded-2xl shadow-lg shadow-brand/20">
                                <User size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-black text-slate-800 tracking-tight">{t('account.personal_info')}</h3>
                                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Données Publiques & Privées</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {[
                                { label: 'Prénom', icon: User, value: 'Mohamed' },
                                { label: 'Nom', icon: User, value: 'Ali' },
                                { label: 'Email', icon: Mail, value: 'mohamed.ali@recolty.tn' },
                                { label: 'Téléphone', icon: Phone, value: '+216 22 345 678' }
                            ].map((field, i) => (
                                <div key={i} className="space-y-3">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">{field.label}</label>
                                    <div className="relative group">
                                        <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-brand transition-all">
                                            <field.icon size={18} />
                                        </div>
                                        <input
                                            type="text"
                                            defaultValue={field.value}
                                            className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-[20px] focus:border-brand focus:ring-8 focus:ring-brand/5 outline-none font-bold text-slate-700 transition-all shadow-inner border-transparent"
                                        />
                                    </div>
                                </div>
                            ))}
                            <div className="md:col-span-2 space-y-3">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Adresse de l'exploitation</label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-brand transition-all">
                                        <MapPin size={18} />
                                    </div>
                                    <input
                                        type="text"
                                        defaultValue="Route de Tunis, Béja, Tunisie"
                                        className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-[20px] focus:border-brand focus:ring-8 focus:ring-brand/5 outline-none font-bold text-slate-700 transition-all shadow-inner border-transparent"
                                    />
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="bg-white rounded-[40px] border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
                        <div className="p-10 pb-4 border-b border-slate-50">
                            <h3 className="text-xl font-black text-slate-800 tracking-tight">{t('account.security')}</h3>
                        </div>
                        <div className="divide-y divide-slate-50">
                            {[
                                { icon: Lock, title: 'Mot de passe', desc: 'Dernière modification il y a 3 mois', action: 'Changer' },
                                { icon: Bell, title: 'Notifications App', desc: 'Alertes météo et rappels d\'irrigation', action: 'Configurer' },
                                { icon: Globe, title: 'Langue de l\'interface', desc: 'Actuellement réglé sur Français', action: 'Modifier' },
                            ].map((item, i) => (
                                <div key={i} className="p-8 flex items-center justify-between hover:bg-slate-50/50 transition-all cursor-pointer group">
                                    <div className="flex items-center gap-6">
                                        <div className="p-4 bg-slate-50 rounded-2xl text-slate-400 group-hover:text-brand transition-all group-hover:scale-110">
                                            <item.icon size={22} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-800 group-hover:text-brand transition-colors">{item.title}</p>
                                            <p className="text-xs text-slate-400 font-medium">{item.desc}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 text-brand font-black text-[10px] uppercase tracking-widest bg-brand/5 px-4 py-2 rounded-xl group-hover:bg-brand group-hover:text-white transition-all">
                                        {item.action} <ChevronRight size={14} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
