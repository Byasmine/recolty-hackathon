import React from 'react';
import { Briefcase, Plus, Search, Filter, MoreVertical, Calendar } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const projects = [
    { id: 1, name: 'Parcelle Nord - Blé', type: 'Céréales', area: '15 ha', status: 'En croissance', progress: 65, lastAction: 'Fertilisation le 10/03' },
    { id: 2, name: 'Verger Est - Olives', type: 'Arboriculture', area: '8 ha', status: 'Irrigation', progress: 40, lastAction: 'Taille terminée le 05/03' },
    { id: 3, name: 'Serre 1 - Tomates', type: 'Maraîchage', area: '2 ha', status: 'Récolte proche', progress: 90, lastAction: 'Traitement bio le 12/03' },
];

export default function Projects() {
    const { t } = useTranslation();
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-black text-slate-800 tracking-tight">{t('projects.title')}</h1>
                    <p className="text-slate-500 font-medium text-sm">{t('projects.subtitle')}</p>
                </div>
                <button className="btn-primary group">
                    <Plus size={20} className="group-hover:rotate-90 transition-transform" />
                    {t('projects.new_project')}
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input type="text" placeholder="Rechercher un projet..." className="w-full h-12 pl-12 pr-4 bg-white border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-brand/20 transition-all font-medium" />
                </div>
                <div className="flex gap-2">
                    <button className="flex-1 h-12 bg-white border border-slate-100 rounded-2xl flex items-center justify-center gap-2 font-bold text-slate-600 hover:bg-slate-50">
                        <Filter size={18} /> Filtres
                    </button>
                    <button className="flex-1 h-12 bg-white border border-slate-100 rounded-2xl flex items-center justify-center gap-2 font-bold text-slate-600 hover:bg-slate-50">
                        <Calendar size={18} /> Archives
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map(project => (
                    <div key={project.id} className="card-widget hover:shadow-xl transition-all cursor-pointer group border-b-4 border-b-brand/10 hover:border-b-brand">
                        <div className="flex justify-between items-start mb-4">
                            <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-lg shadow-slate-900/20">
                                <Briefcase size={24} />
                            </div>
                            <button className="text-slate-300 hover:text-slate-600">
                                <MoreVertical size={20} />
                            </button>
                        </div>
                        <h3 className="text-lg font-black text-slate-800 mb-1 group-hover:text-brand transition-colors">{project.name}</h3>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">{project.type} • {project.area}</p>

                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between text-xs mb-2">
                                    <span className="font-bold text-slate-500">Progression</span>
                                    <span className="font-black text-brand">{project.progress}%</span>
                                </div>
                                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-brand rounded-full" style={{ width: `${project.progress}%` }}></div>
                                </div>
                            </div>
                            <div className="pt-4 border-t border-slate-50 flex justify-between items-center text-xs">
                                <span className="px-2 py-1 rounded-lg bg-emerald-50 text-brand font-black uppercase tracking-tighter">{project.status}</span>
                                <span className="text-slate-400 font-medium italic">{project.lastAction}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
