import React, { useState } from 'react';
import {
    Users, Search, Filter, MoreVertical,
    MapPin, Briefcase, ShieldCheck, Mail, Phone
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const initialFarmers = [
    { id: 1, name: 'Ahmed Mansour', region: 'Béja', projects: 3, status: 'active', email: 'ahmed@mail.com', phone: '+216 98 123 456' },
    { id: 2, name: 'Sami Ben Ali', region: 'Tunis', projects: 1, status: 'active', email: 'sami@mail.com', phone: '+216 55 456 789' },
    { id: 3, name: 'Leila Trabelsi', region: 'Sfax', projects: 5, status: 'inactive', email: 'leila@mail.com', phone: '+216 20 789 012' },
    { id: 4, name: 'Yassine Toumi', region: 'Sousse', projects: 2, status: 'active', email: 'yassine@mail.com', phone: '+216 99 234 567' },
    { id: 5, name: 'Fatma Baklouti', region: 'Kairouan', projects: 4, status: 'active', email: 'fatma@mail.com', phone: '+216 22 345 678' },
];

export default function AdminFarmers() {
    const { t } = useTranslation();
    const [searchTerm, setSearchTerm] = useState('');

    const filteredFarmers = initialFarmers.filter(f =>
        f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        f.region.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-black text-slate-800 tracking-tight">Gestion des Agriculteurs</h1>
                <p className="text-slate-500 font-medium text-sm">Consultez et gérez tous les agriculteurs inscrits sur Recolty.</p>
            </div>

            <div className="bg-white p-4 rounded-[28px] border border-slate-100 shadow-sm flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Rechercher par nom ou région..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full h-12 pl-12 pr-4 bg-slate-50 border-transparent focus:border-brand focus:ring-8 focus:ring-brand/5 border rounded-2xl outline-none font-bold text-slate-700 transition-all shadow-inner"
                    />
                </div>
                <button className="h-12 px-6 flex items-center gap-2 bg-white rounded-2xl border border-slate-100 text-slate-500 font-bold text-sm hover:text-brand transition-all shadow-sm">
                    <Filter size={18} /> Filtres
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredFarmers.map(farmer => (
                    <motion.div
                        key={farmer.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-xl transition-all group"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className="w-14 h-14 rounded-2xl bg-brand/10 text-brand flex items-center justify-center font-black text-lg">
                                {farmer.name.charAt(0)}
                            </div>
                            <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${farmer.status === 'active' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
                                {farmer.status === 'active' ? 'Actif' : 'Inactif'}
                            </span>
                        </div>

                        <h3 className="text-lg font-black text-slate-800 mb-1 group-hover:text-brand transition-colors">{farmer.name}</h3>

                        <div className="space-y-3 mt-4">
                            <div className="flex items-center gap-3 text-sm font-medium text-slate-500">
                                <MapPin size={16} className="text-slate-300" />
                                {farmer.region}
                            </div>
                            <div className="flex items-center gap-3 text-sm font-medium text-slate-500">
                                <Mail size={16} className="text-slate-300" />
                                {farmer.email}
                            </div>
                            <div className="flex items-center gap-3 text-sm font-medium text-slate-500">
                                <Phone size={16} className="text-slate-300" />
                                {farmer.phone}
                            </div>
                        </div>

                        <div className="mt-6 pt-6 border-t border-slate-50 flex justify-between items-center">
                            <div className="flex items-center gap-2">
                                <Briefcase size={16} className="text-brand" />
                                <span className="text-sm font-black text-slate-700">{farmer.projects} Projets</span>
                            </div>
                            <button className="text-brand font-bold text-sm hover:underline">Détails &gt;</button>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
