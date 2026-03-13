import React, { useState } from 'react';
import {
    Users, UserPlus, Search, Filter, MoreVertical,
    ShieldCheck, Edit2, Trash2, Mail, X, Check
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';

const initialTeam = [
    { id: 1, name: 'Admin Principal', role: 'admin', email: 'admin@recolty.tn', status: 'active' },
    { id: 2, name: 'Karim Dahmani', role: 'support', email: 'karim.d@recolty.tn', status: 'active' },
    { id: 3, name: 'Sarra Jendoubi', role: 'agronomist', email: 'sarra.j@recolty.tn', status: 'active' },
    { id: 4, name: 'Moez Gharbi', role: 'support', email: 'moez.g@recolty.tn', status: 'inactive' },
];

export default function AdminTeam() {
    const { t } = useTranslation();
    const [team, setTeam] = useState(initialTeam);
    const [searchTerm, setSearchTerm] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [newMember, setNewMember] = useState({ name: '', role: 'support', email: '', status: 'active' });

    const handleAddMember = (e) => {
        e.preventDefault();
        const member = {
            id: Date.now(),
            ...newMember
        };
        setTeam([member, ...team]);
        setNewMember({ name: '', role: 'support', email: '', status: 'active' });
        setShowModal(false);
    };

    const handleDelete = (id) => {
        if (window.confirm("Êtes-vous sûr ?")) {
            setTeam(team.filter(m => m.id !== id));
        }
    };

    const filteredTeam = team.filter(m =>
        m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-black text-slate-800 tracking-tight">{t('admin_dashboard.team.title')}</h1>
                    <p className="text-slate-500 font-medium text-sm">{t('admin_dashboard.team.subtitle')}</p>
                </div>
                <button onClick={() => setShowModal(true)} className="btn-primary group">
                    <UserPlus size={20} className="group-hover:scale-110 transition-transform" />
                    {t('admin_dashboard.team.add_btn')}
                </button>
            </div>

            <div className="bg-white p-4 rounded-[28px] border border-slate-100 shadow-sm flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Rechercher un membre..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full h-12 pl-12 pr-4 bg-slate-50 border-transparent focus:border-brand focus:ring-8 focus:ring-brand/5 border rounded-2xl outline-none font-bold text-slate-700 transition-all shadow-inner"
                    />
                </div>
            </div>

            <div className="bg-white rounded-[32px] border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50/50 border-b border-slate-50">
                            <tr>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('admin_dashboard.team.table.member')}</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('admin_dashboard.team.table.role')}</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('admin_dashboard.team.table.status')}</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">{t('admin_dashboard.team.table.actions')}</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {filteredTeam.map(member => (
                                <tr key={member.id} className="hover:bg-slate-50/50 transition-all group">
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 font-black text-sm">
                                                {member.name.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="font-black text-slate-800 text-sm">{member.name}</p>
                                                <p className="text-xs text-slate-400 font-bold flex items-center gap-1">
                                                    <Mail size={12} /> {member.email}
                                                </p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <span className="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-lg">
                                            {t(`admin_dashboard.team.roles.${member.role}`)}
                                        </span>
                                    </td>
                                    <td className="px-8 py-5">
                                        <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 w-fit ${member.status === 'active' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
                                            <ShieldCheck size={12} />
                                            {member.status === 'active' ? t('admin_dashboard.team.status_active') : t('admin_dashboard.team.status_inactive')}
                                        </span>
                                    </td>
                                    <td className="px-8 py-5 text-right">
                                        <div className="flex justify-end gap-2">
                                            <button className="p-2 text-slate-400 hover:text-brand hover:bg-white rounded-xl transition-all shadow-sm border border-transparent hover:border-slate-100">
                                                <Edit2 size={16} />
                                            </button>
                                            <button onClick={() => handleDelete(member.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-white rounded-xl transition-all shadow-sm border border-transparent hover:border-slate-100">
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <AnimatePresence>
                {showModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
                        onClick={() => setShowModal(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-white rounded-[40px] shadow-2xl max-w-lg w-full overflow-hidden"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="p-8 border-b border-slate-100 flex justify-between items-center">
                                <h2 className="text-2xl font-black text-slate-800 tracking-tight">{t('admin_dashboard.team.add_btn')}</h2>
                                <button onClick={() => setShowModal(false)} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                                    <X size={24} className="text-slate-400" />
                                </button>
                            </div>

                            <form onSubmit={handleAddMember} className="p-8 space-y-6">
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Nom Complet</label>
                                        <input
                                            required
                                            type="text"
                                            value={newMember.name}
                                            onChange={e => setNewMember({ ...newMember, name: e.target.value })}
                                            className="w-full px-6 py-4 bg-slate-50 border-transparent border focus:border-brand focus:ring-8 focus:ring-brand/5 outline-none font-bold rounded-2xl transition-all shadow-inner"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Email</label>
                                        <input
                                            required
                                            type="email"
                                            value={newMember.email}
                                            onChange={e => setNewMember({ ...newMember, email: e.target.value })}
                                            className="w-full px-6 py-4 bg-slate-50 border-transparent border focus:border-brand focus:ring-8 focus:ring-brand/5 outline-none font-bold rounded-2xl transition-all shadow-inner"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Rôle</label>
                                        <select
                                            value={newMember.role}
                                            onChange={e => setNewMember({ ...newMember, role: e.target.value })}
                                            className="w-full px-6 py-4 bg-slate-50 border-transparent border focus:border-brand focus:ring-8 focus:ring-brand/5 outline-none font-bold rounded-2xl transition-all shadow-inner appearance-none"
                                        >
                                            <option value="admin">Administrateur</option>
                                            <option value="support">Support</option>
                                            <option value="agronomist">Expert Agronome</option>
                                        </select>
                                    </div>
                                </div>

                                <button type="submit" className="w-full py-5 bg-brand text-white font-black text-sm uppercase tracking-widest rounded-[24px] hover:bg-emerald-600 transition-all shadow-xl shadow-brand/20 flex items-center justify-center gap-2">
                                    <Check size={20} />
                                    {t('employees.save_btn')}
                                </button>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
