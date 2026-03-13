import React from 'react';
import {
    CloudRain, Sun, Cloud, CloudLightning, Wind, Droplets,
    Thermometer, SunMedium, CloudSun, MapPin, Calendar,
    ArrowDown, ArrowUp, Info, AlertTriangle, Eye, Navigation
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Weather() {
    const { t } = useTranslation();
    const hourlyForecast = [
        { time: '08:00', temp: 18, icon: Sun, desc: 'Ensoleillé' },
        { time: '10:00', temp: 20, icon: CloudSun, desc: 'Quelques nuages' },
        { time: '12:00', temp: 23, icon: Sun, desc: 'Ensoleillé' },
        { time: '14:00', temp: 25, icon: Sun, desc: 'Ensoleillé' },
        { time: '16:00', temp: 24, icon: CloudSun, desc: 'Voilé' },
        { time: '18:00', temp: 21, icon: Cloud, desc: 'Nuageux' },
        { time: '20:00', temp: 19, icon: CloudRain, desc: 'Pluie légère' },
    ];

    const weeklyForecast = [
        { day: 'Demain', min: 14, max: 24, icon: Sun, rain: '5%' },
        { day: 'Samedi', min: 15, max: 26, icon: Sun, rain: '0%' },
        { day: 'Dimanche', min: 16, max: 22, icon: CloudRain, rain: '65%' },
        { day: 'Lundi', min: 13, max: 19, icon: CloudLightning, rain: '80%' },
        { day: 'Mardi', min: 14, max: 21, icon: CloudSun, rain: '15%' },
        { day: 'Mercredi', min: 15, max: 23, icon: Sun, rain: '5%' },
    ];

    return (
        <div className="max-w-6xl mx-auto space-y-8 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header with Location & Date */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
                <div className="flex items-center gap-6">
                    <div className="p-4 bg-brand/10 text-brand rounded-[24px]">
                        <MapPin size={32} />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-slate-800 tracking-tight">{t('weather_page.title')}</h1>
                        <p className="text-slate-500 font-bold text-sm flex items-center gap-2">
                            <span className="text-brand">Béja, Tunisie</span> • Mise à jour il y a 5 min
                        </p>
                    </div>
                </div>
                <div className="bg-slate-50 px-6 py-3 rounded-2xl flex items-center gap-3 text-slate-600 font-bold text-sm border border-slate-100">
                    <Calendar size={18} className="text-brand" />
                    Vendredi, 13 Mars 2026
                </div>
            </div>

            {/* Main Weather Card */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* Current Condition & Main Stats */}
                <div className="lg:col-span-8 space-y-8">
                    <div className="relative overflow-hidden bg-gradient-to-br from-brand to-emerald-700 rounded-[40px] p-10 text-white shadow-2xl shadow-brand/20">
                        {/* Decorative Sun/Cloud */}
                        <Sun className="absolute -top-10 -right-10 w-64 h-64 text-white/10" strokeWidth={1} />

                        <div className="relative z-10 flex flex-col md:flex-row justify-between gap-10">
                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <Sun size={64} className="text-yellow-300 drop-shadow-lg" />
                                    <div>
                                        <div className="text-7xl font-black tracking-tighter">22°C</div>
                                        <p className="text-emerald-50 font-black text-xl">Principalement ensoleillé</p>
                                    </div>
                                </div>
                                <div className="flex flex-wrap gap-4">
                                    <div className="px-4 py-2 bg-white/10 rounded-2xl backdrop-blur-md border border-white/5 flex items-center gap-2 text-sm font-bold">
                                        <ArrowUp size={16} className="text-yellow-300" /> Max: 25°
                                    </div>
                                    <div className="px-4 py-2 bg-white/10 rounded-2xl backdrop-blur-md border border-white/5 flex items-center gap-2 text-sm font-bold">
                                        <ArrowDown size={16} className="text-blue-300" /> Min: 12°
                                    </div>
                                    <div className="px-4 py-2 bg-white/10 rounded-2xl backdrop-blur-md border border-white/5 flex items-center gap-2 text-sm font-bold">
                                        <SunMedium size={16} className="text-orange-300" /> UV: 6 (Élevé)
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
                                {[
                                    { icon: Droplets, label: t('weather_page.humidity'), val: '42%' },
                                    { icon: Wind, label: t('weather_page.wind'), val: '14 km/h' },
                                    { icon: Navigation, label: t('weather_page.direction') || 'Direction', val: 'Nord-Est' },
                                    { icon: Eye, label: t('weather_page.visibility') || 'Visibilité', val: '10 km' }
                                ].map((item, i) => (
                                    <div key={i} className="p-4 bg-white/10 rounded-3xl backdrop-blur-md border border-white/5 text-center">
                                        <item.icon size={20} className="mx-auto mb-2 opacity-70" />
                                        <p className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-1">{item.label}</p>
                                        <p className="font-black text-sm">{item.val}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Hourly Forecast Timeline */}
                    <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm overflow-hidden">
                        <h3 className="text-lg font-black text-slate-800 tracking-tight mb-8 px-2 flex items-center gap-3">
                            <Calendar size={20} className="text-brand" />
                            Prévisions par heure
                        </h3>
                        <div className="flex overflow-x-auto pb-4 gap-6 scrollbar-hide px-2">
                            {hourlyForecast.map((h, i) => (
                                <div key={i} className="flex-shrink-0 text-center space-y-4 min-w-[90px] p-4 rounded-3xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100 group">
                                    <p className="text-xs font-black text-slate-400 uppercase">{h.time}</p>
                                    <div className="mx-auto text-brand group-hover:scale-110 transition-transform">
                                        <h.icon size={32} />
                                    </div>
                                    <p className="text-xl font-black text-slate-800">{h.temp}°</p>
                                    <p className="text-[10px] font-bold text-slate-400">{h.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Sidebar: Weekly Forecast & Agricultural Details */}
                <div className="lg:col-span-4 space-y-8">

                    {/* Weekly Card */}
                    <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
                        <h3 className="text-lg font-black text-slate-800 tracking-tight mb-8">7 Prochains Jours</h3>
                        <div className="space-y-6">
                            {weeklyForecast.map((w, i) => (
                                <div key={i} className="flex items-center justify-between group">
                                    <p className="w-20 font-bold text-slate-600 text-sm group-hover:text-brand transition-colors">{w.day}</p>
                                    <div className="flex items-center gap-3">
                                        {parseInt(w.rain) > 20 && (
                                            <span className="text-[10px] font-black text-blue-500 bg-blue-50 px-2 py-0.5 rounded-lg">
                                                {w.rain}
                                            </span>
                                        )}
                                        <w.icon size={22} className="text-slate-400 group-hover:text-amber-500 transition-all" />
                                    </div>
                                    <div className="flex items-center gap-3 text-sm">
                                        <span className="font-black text-slate-800">{w.max}°</span>
                                        <span className="font-bold text-slate-300">{w.min}°</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="w-full mt-10 py-4 bg-slate-50 text-slate-600 font-black text-xs uppercase tracking-widest rounded-3xl hover:bg-slate-100 transition-all">
                            Voir le calendrier lunaire
                        </button>
                    </div>

                    {/* Agricultural Alerts */}
                    <div className="bg-amber-50 p-8 rounded-[40px] border border-amber-100 space-y-4 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 text-amber-200">
                            <AlertTriangle size={80} strokeWidth={1} />
                        </div>
                        <div className="relative z-10 space-y-4">
                            <div className="flex items-center gap-3 text-amber-700">
                                <AlertTriangle size={20} />
                                <span className="font-black text-sm uppercase tracking-widest">Conseil Culture</span>
                            </div>
                            <h4 className="font-black text-slate-800">Risque de gel léger prévu Lundi</h4>
                            <p className="text-xs text-slate-600 font-medium leading-relaxed">
                                Les températures nocturnes devraient chuter à 13°C. Une protection supplémentaire pour les jeunes plants de tomates est conseillée.
                            </p>
                            <button className="text-[10px] font-black text-amber-700 uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all">
                                Liste des cultures à risque <ChevronRight size={14} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Grid: Soil & Detailed Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                    { title: 'Humidité Sol (20cm)', val: '65%', desc: 'Optimal pour le blé', icon: Droplets, color: 'text-emerald-500', bg: 'bg-emerald-50' },
                    { title: 'Pression Atmo', val: '1013 hPa', desc: 'Stable, temps clair', icon: Thermometer, color: 'text-blue-500', bg: 'bg-blue-50' },
                    { title: 'Indice de Risque Incendie', val: 'Faible', desc: 'Vent calme, humidité stable', icon: Info, color: 'text-slate-500', bg: 'bg-slate-100' },
                ].map((stat, i) => (
                    <div key={i} className="bg-white p-8 rounded-[36px] border border-slate-100 shadow-sm space-y-4 hover:border-brand/30 transition-colors cursor-pointer group">
                        <div className={`w-12 h-12 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center transition-transform group-hover:scale-110`}>
                            <stat.icon size={24} />
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.title}</p>
                            <p className="text-3xl font-black text-slate-800">{stat.val}</p>
                            <p className="text-xs font-bold text-slate-500">{stat.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function ChevronRight({ size, className }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <path d="m9 18 6-6-6-6" />
        </svg>
    );
}
