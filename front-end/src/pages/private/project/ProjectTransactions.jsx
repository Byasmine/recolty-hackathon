import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';

export default function ProjectTransactions() {
    const { t } = useTranslation();
    const [records, setRecords] = useState([]);
    const [type, setType] = useState('revenue');
    const [form, setForm] = useState({
        amount: '', date: new Date().toISOString().split('T')[0], description: ''
    });

    const handleAdd = (e) => {
        e.preventDefault();
        setRecords([{ id: Date.now(), type, ...form }, ...records]);
        setForm({ amount: '', date: new Date().toISOString().split('T')[0], description: '' });
    };

    const handleDelete = (id) => setRecords(records.filter(r => r.id !== id));

    return (
        <div className="space-y-8">
            <h2 className="text-xl font-black text-white border-l-4 border-emerald-500 pl-4">
                {t('project_dashboard.transactions.title')}
            </h2>

            {/* Add Form */}
            <div className="bg-slate-800 rounded-3xl p-6 border border-slate-700/50">
                <p className="text-sm font-bold text-slate-400 mb-4">{t('project_dashboard.transactions.add_title')}</p>
                <form onSubmit={handleAdd} className="flex flex-wrap items-end gap-4">
                    <div className="flex gap-0 rounded-xl overflow-hidden border border-slate-600 self-end">
                        <button type="button" onClick={() => setType('revenue')}
                            className={`px-5 py-3 font-black text-xs uppercase tracking-wider transition-colors ${type === 'revenue' ? 'bg-emerald-500 text-white' : 'bg-slate-700 text-slate-400'}`}>
                            + {t('project_dashboard.transactions.revenue')}
                        </button>
                        <button type="button" onClick={() => setType('expense')}
                            className={`px-5 py-3 font-black text-xs uppercase tracking-wider transition-colors ${type === 'expense' ? 'bg-red-500 text-white' : 'bg-slate-700 text-slate-400'}`}>
                            - {t('project_dashboard.transactions.expense')}
                        </button>
                    </div>
                    <div className="space-y-1 flex-1 min-w-[120px]">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{t('project_dashboard.transactions.amount')}</label>
                        <input required type="number" step="0.001" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })}
                            className="w-full px-4 py-3 bg-slate-700 border border-slate-600 text-white font-bold rounded-xl outline-none focus:border-emerald-500 transition-colors" />
                    </div>
                    <div className="space-y-1 w-40">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{t('project_dashboard.transactions.date')}</label>
                        <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })}
                            className="w-full px-4 py-3 bg-slate-700 border border-slate-600 text-white font-bold rounded-xl outline-none focus:border-emerald-500 transition-colors" />
                    </div>
                    <div className="space-y-1 flex-1 min-w-[180px]">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{t('project_dashboard.transactions.description')}</label>
                        <input type="text" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
                            className="w-full px-4 py-3 bg-slate-700 border border-slate-600 text-white font-bold rounded-xl outline-none focus:border-emerald-500 transition-colors" />
                    </div>
                    <button type="submit" className="px-8 py-3 bg-emerald-500 text-white font-black rounded-xl hover:bg-emerald-600 transition-colors shadow-lg shadow-emerald-500/20">
                        {t('project_dashboard.transactions.add_btn')}
                    </button>
                </form>
            </div>

            {/* History Table */}
            <div className="bg-slate-800 rounded-3xl p-6 border border-slate-700/50">
                <h3 className="text-sm font-bold text-slate-400 mb-4">{t('project_dashboard.transactions.history')}</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-slate-700">
                                <th className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest">{t('project_dashboard.transactions.table.date')}</th>
                                <th className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest">{t('project_dashboard.transactions.table.description')}</th>
                                <th className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest">{t('project_dashboard.transactions.table.amount')}</th>
                                <th className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest">{t('project_dashboard.transactions.table.actions')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {records.map(r => (
                                <motion.tr key={r.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-b border-slate-700/50 hover:bg-slate-700/30">
                                    <td className="px-4 py-3 text-sm font-bold text-slate-300">{r.date}</td>
                                    <td className="px-4 py-3 text-sm font-bold text-slate-300">{r.description || '-'}</td>
                                    <td className={`px-4 py-3 text-sm font-black ${r.type === 'revenue' ? 'text-emerald-400' : 'text-red-400'}`}>
                                        {r.type === 'revenue' ? '+' : '-'}{r.amount} TND
                                    </td>
                                    <td className="px-4 py-3">
                                        <button onClick={() => handleDelete(r.id)} className="p-1.5 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
                                            <Trash2 size={16} />
                                        </button>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                    {records.length === 0 && (
                        <p className="text-center py-10 text-slate-500 font-bold text-sm">{t('project_dashboard.transactions.no_records')}</p>
                    )}
                </div>
            </div>
        </div>
    );
}
