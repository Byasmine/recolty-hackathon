import React, { useState } from 'react';
import {
    Briefcase, Search, Filter, MoreVertical,
    User, Tag, Calendar, Activity, ChevronRight
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const initialProjects = [
    { id: 1, name: 'Parcelle Nord - Blé', farmer: 'Ahmed Mansour', type: 'Céréales', status: 'En croissance', progress: 65, area: '15 ha' },
    { id: 2, name: 'Verger Est - Olives', farmer: 'Sami Ben Ali', type: 'Arboriculture', status: 'Irrigation', progress: 40, area: '8 ha' },
    { id: 3, name: 'Serre 1 - Tomates', farmer: 'Leila Trabelsi', type: 'Maraîchage', status: 'Récolte proche', progress: 90, area: '2 ha' },
    { id: 4, name: 'Champ Sud - Maïs', farmer: 'Ahmed Mansour', type: 'Céréales', status: 'En dormance', progress: 20, area: '12 ha' },
    { id: 5, name: 'Élevage Bovin', farmer: 'Fatma Baklouti', type: 'Élevage', status: 'Actif', progress: 100, area: '5 ha' },
];

export default function AdminProjects() {
    const { t } = useTranslation();
    const [searchTerm, setSearchTerm] = useState('');

    const filteredProjects = initialProjects.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.farmer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.type.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-black text-slate-800 tracking-tight">Vue Globale des Projets</h1>
                <p className="text-slate-500 font-medium text-sm">Supervisez tous les projets agricoles actifs sur la plateforme.</p>
            </div>

            <div className="bg-white p-4 rounded-[28px] border border-slate-100 shadow-sm flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Rechercher par projet, agriculteur ou type..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full h-12 pl-12 pr-4 bg-slate-50 border-transparent focus:border-brand focus:ring-8 focus:ring-brand/5 border rounded-2xl outline-none font-bold text-slate-700 transition-all shadow-inner"
                    />
                </div>
                <button className="h-12 px-6 flex items-center gap-2 bg-white rounded-2xl border border-slate-100 text-slate-500 font-bold text-sm hover:text-brand transition-all shadow-sm">
                    <Filter size={18} /> Filtrer par Type
                </button>
            </div>

            <div className="bg-white rounded-[32px] border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left font-sans">
                        <thead className="bg-slate-50/50 border-b border-slate-50">
                            <tr>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-wrap">Projet</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Agriculteur</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-wrap">Type & Surface</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Progression</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Statut</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Détails</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {filteredProjects.map(project => (
                                <tr key={project.id} className="hover:bg-slate-50/50 transition-all group">
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-lg shadow-slate-900/20">
                                                <Briefcase size={20} />
                                            </div>
                                            <span className="font-black text-slate-800 text-sm">{project.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-2 text-slate-600 font-bold text-sm">
                                            <User size={14} className="text-slate-400" />
                                            {project.farmer}
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <div className="flex flex-col">
                                            <span className="text-xs font-black text-slate-800 uppercase tracking-tighter">{project.type}</span>
                                            <span className="text-[10px] font-bold text-slate-400">{project.area}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <div className="w-32">
                                            <div className="flex justify-between text-[10px] mb-1 font-black text-brand">
                                                <span>{project.progress}%</span>
                                            </div>
                                            <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                                <div className="h-full bg-brand rounded-full" style={{ width: `${project.progress}%` }}></div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-brand text-[10px] font-black uppercase border border-emerald-100 ring-4 ring-emerald-50/50">
                                            {project.status}
                                        </span>
                                    </td>
                                    <td className="px-8 py-5 text-right">
                                        <button className="p-2 text-slate-300 hover:text-brand transition-colors">
                                            <ChevronRight size={20} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
