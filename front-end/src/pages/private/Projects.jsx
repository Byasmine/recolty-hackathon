import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Briefcase, Plus, Search, Filter, MoreVertical, Calendar, X, Leaf } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';

const initialProjects = [
    { id: 1, name: 'Parcelle Nord - Blé', type: 'Céréales', area: '15 ha', status: 'En croissance', progress: 65, lastAction: 'Fertilisation le 10/03' },
    { id: 2, name: 'Verger Est - Olives', type: 'Arboriculture', area: '8 ha', status: 'Irrigation', progress: 40, lastAction: 'Taille terminée le 05/03' },
    { id: 3, name: 'Serre 1 - Tomates', type: 'Maraîchage', area: '2 ha', status: 'Récolte proche', progress: 90, lastAction: 'Traitement bio le 12/03' },
];

export default function Projects() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [projects, setProjects] = useState(initialProjects);
    const [showModal, setShowModal] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [newProject, setNewProject] = useState({ name: '' });

    const handleAddProject = (e) => {
        e.preventDefault();
        const project = {
            id: Date.now(),
            name: newProject.name,
            type: '-',
            area: '-',
            status: 'Nouveau',
            progress: 0,
            lastAction: '-',
        };
        setProjects([project, ...projects]);
        setNewProject({ name: '' });
        setShowModal(false);
    };

    const filteredProjects = projects.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.type.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-black text-slate-800 tracking-tight">{t('projects.title')}</h1>
                    <p className="text-slate-500 font-medium text-sm">{t('projects.subtitle')}</p>
                </div>
                <button onClick={() => setShowModal(true)} className="btn-primary group">
                    <Plus size={20} className="group-hover:rotate-90 transition-transform" />
                    {t('projects.new_project')}
                </button>
            </div>

            {/* Search & Filters */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder={t('projects.search_placeholder')}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full h-12 pl-12 pr-4 bg-white border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-brand/20 transition-all font-medium"
                    />
                </div>
                <div className="flex gap-2">
                    <button className="flex-1 h-12 bg-white border border-slate-100 rounded-2xl flex items-center justify-center gap-2 font-bold text-slate-600 hover:bg-slate-50">
                        <Filter size={18} /> {t('projects.filters')}
                    </button>
                    <button className="flex-1 h-12 bg-white border border-slate-100 rounded-2xl flex items-center justify-center gap-2 font-bold text-slate-600 hover:bg-slate-50">
                        <Calendar size={18} /> {t('projects.archives')}
                    </button>
                </div>
            </div>

            {/* Project Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map(project => (
                    <motion.div
                        key={project.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        onClick={() => navigate(`/dashboard/projects/${project.id}`)}
                        className="card-widget hover:shadow-xl transition-all cursor-pointer group border-b-4 border-b-brand/10 hover:border-b-brand"
                    >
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
                                    <span className="font-bold text-slate-500">{t('projects.progression')}</span>
                                    <span className="font-black text-brand">{project.progress}%</span>
                                </div>
                                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-brand rounded-full transition-all duration-500" style={{ width: `${project.progress}%` }}></div>
                                </div>
                            </div>
                            <div className="pt-4 border-t border-slate-50 flex justify-between items-center text-xs">
                                <span className="px-2 py-1 rounded-lg bg-emerald-50 text-brand font-black uppercase tracking-tighter">{project.status}</span>
                                <span className="text-slate-400 font-medium italic">{project.lastAction}</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {filteredProjects.length === 0 && (
                <div className="py-20 text-center flex flex-col items-center gap-4">
                    <div className="p-4 bg-slate-50 rounded-full text-slate-300">
                        <Leaf size={40} />
                    </div>
                    <p className="text-slate-400 font-bold">{t('projects.no_projects')}</p>
                </div>
            )}

            {/* Add Project Modal */}
            <AnimatePresence>
                {showModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                        onClick={() => setShowModal(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-white rounded-3xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Modal Header */}
                            <div className="flex items-center justify-between p-6 border-b border-slate-100">
                                <div className="flex items-center gap-3">
                                    <div className="p-2.5 bg-brand/10 text-brand rounded-xl">
                                        <Briefcase size={20} />
                                    </div>
                                    <h2 className="text-lg font-black text-slate-800">{t('projects.add_modal_title')}</h2>
                                </div>
                                <button onClick={() => setShowModal(false)} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                                    <X size={20} className="text-slate-400" />
                                </button>
                            </div>

                            {/* Modal Form */}
                            <form onSubmit={handleAddProject} className="p-6 space-y-5">
                                {/* Project Name */}
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">{t('projects.form.name_label')}</label>
                                    <input
                                        required
                                        type="text"
                                        placeholder={t('projects.form.name_placeholder')}
                                        value={newProject.name}
                                        onChange={e => setNewProject({ ...newProject, name: e.target.value })}
                                        className="w-full px-5 py-4 bg-slate-50 border-transparent border focus:border-brand focus:ring-8 focus:ring-brand/5 outline-none font-bold rounded-2xl transition-all shadow-inner"
                                    />
                                </div>

                                {/* Submit Button */}
                                <button type="submit" className="w-full mt-2 py-5 bg-brand text-white font-black text-sm uppercase tracking-widest rounded-2xl hover:bg-emerald-600 transition-all shadow-xl shadow-brand/20 flex items-center justify-center gap-2">
                                    <Plus size={20} />
                                    {t('projects.save_btn')}
                                </button>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
