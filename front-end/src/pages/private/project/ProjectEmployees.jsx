import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Users, UserPlus, Trash2 } from 'lucide-react';

export default function ProjectEmployees() {
    const { t } = useTranslation();
    const [employees, setEmployees] = useState([]);
    const [form, setForm] = useState({ name: '', role: '' });

    const handleAdd = (e) => {
        e.preventDefault();
        setEmployees([{ id: Date.now(), ...form, status: 'active' }, ...employees]);
        setForm({ name: '', role: '' });
    };

    const handleDelete = (id) => setEmployees(employees.filter(e => e.id !== id));

    return (
        <div className="space-y-8">
            <h2 className="text-xl font-black text-white border-l-4 border-emerald-500 pl-4">
                {t('project_dashboard.employees.title')}
            </h2>

            {/* Add Form */}
            <div className="bg-slate-800 rounded-3xl p-6 border border-slate-700/50">
                <p className="text-sm font-bold text-slate-400 mb-4">{t('project_dashboard.employees.add_title')}</p>
                <form onSubmit={handleAdd} className="flex flex-wrap items-end gap-4">
                    <div className="space-y-1 flex-1 min-w-[180px]">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{t('project_dashboard.employees.name')}</label>
                        <input required type="text" placeholder="Ex: Ahmed Mansour" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                            className="w-full px-4 py-3 bg-slate-700 border border-slate-600 text-white font-bold rounded-xl outline-none focus:border-emerald-500 transition-colors" />
                    </div>
                    <div className="space-y-1 flex-1 min-w-[180px]">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{t('project_dashboard.employees.role')}</label>
                        <input required type="text" placeholder="Ex: Ouvrier agricole" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}
                            className="w-full px-4 py-3 bg-slate-700 border border-slate-600 text-white font-bold rounded-xl outline-none focus:border-emerald-500 transition-colors" />
                    </div>
                    <button type="submit" className="px-8 py-3 bg-emerald-500 text-white font-black rounded-xl hover:bg-emerald-600 transition-colors shadow-lg shadow-emerald-500/20 flex items-center gap-2">
                        <UserPlus size={18} />
                        {t('project_dashboard.employees.add_btn')}
                    </button>
                </form>
            </div>

            {/* Employee List */}
            <div className="bg-slate-800 rounded-3xl p-6 border border-slate-700/50">
                <div className="flex items-center gap-2 mb-4">
                    <Users size={18} className="text-slate-400" />
                    <h3 className="text-sm font-bold text-slate-400">{t('project_dashboard.employees.list_title')}</h3>
                    <span className="ml-auto text-xs font-black text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full">{employees.length}</span>
                </div>
                <div className="space-y-3">
                    {employees.map(emp => (
                        <motion.div key={emp.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                            className="flex items-center justify-between bg-slate-700/50 rounded-2xl p-4 hover:bg-slate-700 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-black text-sm">
                                    {emp.name.charAt(0)}
                                </div>
                                <div>
                                    <p className="font-bold text-white text-sm">{emp.name}</p>
                                    <p className="text-xs text-slate-400 font-medium">{emp.role}</p>
                                </div>
                            </div>
                            <button onClick={() => handleDelete(emp.id)} className="p-2 text-red-400 hover:bg-red-500/10 rounded-xl transition-colors">
                                <Trash2 size={16} />
                            </button>
                        </motion.div>
                    ))}
                    {employees.length === 0 && (
                        <p className="text-center py-10 text-slate-500 font-bold text-sm">{t('project_dashboard.employees.no_employees')}</p>
                    )}
                </div>
            </div>
        </div>
    );
}
