import React, { useState } from 'react';
import {
    Settings as SettingsIcon, Bell, Globe, Layout,
    Shield, Sliders, Save, CheckCircle2,
    Droplets, CloudRain, Zap, Smartphone,
    Moon, Sun, Gauge, Languages
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Settings() {
    const { t } = useTranslation();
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
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <h1 className="text-3xl font-black text-slate-800 tracking-tight flex items-center gap-4">
                        <div className="p-3 bg-brand text-white rounded-2xl shadow-lg shadow-brand/20">
                            <SettingsIcon size={28} />
                        </div>
                        {t('settings.title')}
                    </h1>
                    <p className="text-slate-500 font-medium mt-2">{t('settings.subtitle')}</p>
                </div>
                <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className={`min-w-[180px] px-8 py-4 rounded-2xl font-black text-sm transition-all flex items-center justify-center gap-3 ${saved ? 'bg-emerald-500 text-white' : 'bg-brand text-white hover:bg-emerald-400'
                        } shadow-xl shadow-brand/20 active:scale-95 disabled:opacity-70`}
                >
                    {isSaving ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    ) : saved ? (
                        <><CheckCircle2 size={20} /> {t('settings.applied') || 'Appliqué'}</>
                    ) : (
                        <><Save size={20} /> {t('common.save') || 'Enregistrer'}</>
                    )}
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Navigation Sidebar (Local to Settings) */}
                <div className="lg:col-span-4 space-y-4">
                    {[
                        { icon: Bell, label: 'Notifications', count: 4, active: true },
                        { icon: Gauge, label: 'Unités & Mesures', active: false },
                        { icon: Layout, label: 'Affichage', active: false },
                        { icon: Shield, label: 'Confidentialité', active: false },
                        { icon: Languages, label: 'Langue & Région', active: false },
                    ].map((item, i) => (
                        <button key={i} className={`w-full flex items-center justify-between p-5 rounded-[24px] transition-all group ${item.active ? 'bg-white shadow-xl shadow-slate-200/50 border border-slate-100' : 'hover:bg-white/50'
                            }`}>
                            <div className="flex items-center gap-4">
                                <div className={`p-2.5 rounded-xl transition-all ${item.active ? 'bg-brand text-white' : 'bg-slate-100 text-slate-400 group-hover:bg-slate-200'
                                    }`}>
                                    <item.icon size={20} />
                                </div>
                                <span className={`font-bold text-sm ${item.active ? 'text-slate-800' : 'text-slate-500'}`}>{item.label}</span>
                            </div>
                            {item.count && (
                                <span className="bg-red-50 text-red-500 px-2.5 py-1 rounded-lg text-[10px] font-black">{item.count}</span>
                            )}
                        </button>
                    ))}
                </div>

                {/* Main Content Area */}
                <div className="lg:col-span-8 space-y-8">

                    {/* Weather & Alerts Section */}
                    <section className="bg-white p-10 rounded-[40px] border border-slate-100 shadow-xl shadow-slate-200/50 space-y-8">
                        <div className="flex items-center justify-between">
                            <h3 className="text-xl font-black text-slate-800 tracking-tight flex items-center gap-3">
                                <Bell className="text-brand" size={24} />
                                Alertes de récolte
                            </h3>
                            <div className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[10px] font-black uppercase tracking-widest">Actif</div>
                        </div>

                        <div className="space-y-6">
                            {[
                                {
                                    icon: CloudRain,
                                    title: 'Alertes Météo Critiques',
                                    desc: 'Gel, tempête, ou fortes pluies à Béja.',
                                    defaultChecked: true
                                },
                                {
                                    icon: Droplets,
                                    title: 'Rappels d\'irrigation',
                                    desc: 'Basé sur l\'humidité du sol en temps réel.',
                                    defaultChecked: true
                                },
                                {
                                    icon: Zap,
                                    title: 'Alertes Équipement',
                                    desc: 'Maintenance pompe ou dysfonctionnement capteur.',
                                    defaultChecked: false
                                },
                                {
                                    icon: Smartphone,
                                    title: 'Notifications Push SMS',
                                    desc: 'Recevoir les urgences par SMS hors connexion.',
                                    defaultChecked: true
                                }
                            ].map((setting, i) => (
                                <div key={i} className="flex items-center justify-between p-6 rounded-3xl bg-slate-50 border border-transparent hover:border-slate-100 transition-all">
                                    <div className="flex items-center gap-5">
                                        <div className="p-3 bg-white rounded-2xl text-slate-400 shadow-sm">
                                            <setting.icon size={22} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-800">{setting.title}</p>
                                            <p className="text-xs text-slate-500 font-medium">{setting.desc}</p>
                                        </div>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input type="checkbox" defaultChecked={setting.defaultChecked} className="sr-only peer" />
                                        <div className="w-14 h-7 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:rounded-full after:h-5 after:w-6 after:transition-all peer-checked:bg-brand"></div>
                                    </label>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Preferences & Theme */}
                    <section className="bg-white p-10 rounded-[40px] border border-slate-100 shadow-xl shadow-slate-200/50 space-y-8">
                        <h3 className="text-xl font-black text-slate-800 tracking-tight flex items-center gap-3">
                            <Sliders className="text-brand" size={24} />
                            Préférences Agricoles
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Unités de Surface</label>
                                <select className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-[20px] focus:border-brand focus:ring-8 focus:ring-brand/5 outline-none font-bold text-slate-700 appearance-none shadow-inner">
                                    <option>Hectares (ha)</option>
                                    <option>Dunams</option>
                                    <option>Mètres Carrés (m²)</option>
                                </select>
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Format des Dates</label>
                                <select className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-[20px] focus:border-brand focus:ring-8 focus:ring-brand/5 outline-none font-bold text-slate-700 appearance-none shadow-inner">
                                    <option>JJ/MM/AAAA</option>
                                    <option>MM/JJ/AAAA</option>
                                </select>
                            </div>
                        </div>

                        <div className="pt-6">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2 mb-4 block">Thème de l'interface</label>
                            <div className="grid grid-cols-3 gap-4">
                                {[
                                    { id: 'light', icon: Sun, label: 'Clair' },
                                    { id: 'dark', icon: Moon, label: 'Sombre' },
                                    { id: 'system', icon: Layout, label: 'Système' },
                                ].map((theme) => (
                                    <button key={theme.id} className={`p-4 rounded-2xl border-2 flex flex-col items-center gap-3 transition-all ${theme.id === 'light' ? 'border-brand bg-brand/5' : 'border-slate-50 hover:border-slate-200'
                                        }`}>
                                        <theme.icon size={24} className={theme.id === 'light' ? 'text-brand' : 'text-slate-400'} />
                                        <span className={`text-xs font-black ${theme.id === 'light' ? 'text-brand' : 'text-slate-500'}`}>{theme.label}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
