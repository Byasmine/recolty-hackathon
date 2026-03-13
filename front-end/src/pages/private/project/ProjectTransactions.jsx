import React, { useState, useRef } from 'react';
import { useOutletContext } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Trash2, FileSpreadsheet } from 'lucide-react';

export default function ProjectTransactions() {
    const { t } = useTranslation();
    const { transactions: records, setTransactions: setRecords } = useOutletContext();
    const [type, setType] = useState('revenue');
    const fileInputRef = useRef(null);
    const [form, setForm] = useState({
        amount: '', date: new Date().toISOString().split('T')[0], description: ''
    });

    const handleAdd = (e) => {
        e.preventDefault();
        setRecords([{ id: Date.now(), type, ...form }, ...records]);
        setForm({ amount: '', date: new Date().toISOString().split('T')[0], description: '' });
    };

    const handleDelete = (id) => setRecords(records.filter(r => r.id !== id));

    const handleCSVImport = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            const lines = ev.target.result.split('\n').filter(l => l.trim());
            const imported = [];
            for (let i = 1; i < lines.length; i++) {
                const cols = lines[i].split(/[,;]/).map(c => c.trim().replace(/^"(.*)"$/, '$1'));
                if (cols[0]) {
                    imported.push({
                        id: Date.now() + i,
                        type: (cols[0] || '').toLowerCase().includes('revenu') ? 'revenue' : 'expense',
                        amount: cols[1] || '0',
                        date: cols[2] || new Date().toISOString().split('T')[0],
                        description: cols[3] || '-'
                    });
                }
            }
            setRecords([...imported, ...records]);
        };
        reader.readAsText(file);
        e.target.value = '';
    };

    return (
        <div className="space-y-6">
            <h2 className="text-lg font-black text-slate-800 border-l-4 border-brand pl-4">
                {t('project_dashboard.transactions.title')}
            </h2>

            {/* Add Form */}
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
                <p className="text-sm font-bold text-slate-500 mb-4">{t('project_dashboard.transactions.add_title')}</p>
                <form onSubmit={handleAdd} className="flex flex-wrap items-end gap-4">
                    <div className="flex gap-0 rounded-xl overflow-hidden border border-slate-200 self-end">
                        <button type="button" onClick={() => setType('revenue')}
                            className={`px-5 py-3 font-black text-xs uppercase tracking-wider transition-colors ${type === 'revenue' ? 'bg-brand text-white' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'}`}>
                            + {t('project_dashboard.transactions.revenue')}
                        </button>
                        <button type="button" onClick={() => setType('expense')}
                            className={`px-5 py-3 font-black text-xs uppercase tracking-wider transition-colors ${type === 'expense' ? 'bg-red-500 text-white' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'}`}>
                            - {t('project_dashboard.transactions.expense')}
                        </button>
                    </div>
                    <div className="space-y-1 flex-1 min-w-[120px]">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('project_dashboard.transactions.amount')}</label>
                        <input required type="number" step="0.001" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-800 font-bold rounded-xl outline-none focus:border-brand focus:ring-2 focus:ring-brand/10 transition-all" />
                    </div>
                    <div className="space-y-1 w-40">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('project_dashboard.transactions.date')}</label>
                        <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-800 font-bold rounded-xl outline-none focus:border-brand transition-all" />
                    </div>
                    <div className="space-y-1 flex-1 min-w-[180px]">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('project_dashboard.transactions.description')}</label>
                        <input type="text" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-800 font-bold rounded-xl outline-none focus:border-brand focus:ring-2 focus:ring-brand/10 transition-all" />
                    </div>
                    <button type="submit" className="px-8 py-3 bg-brand text-white font-black rounded-xl hover:bg-emerald-600 transition-colors shadow-lg shadow-brand/20">
                        {t('project_dashboard.transactions.add_btn')}
                    </button>
                    <button type="button" onClick={() => fileInputRef.current?.click()}
                        className="px-6 py-3 bg-slate-50 border border-slate-200 text-slate-600 font-black rounded-xl hover:bg-slate-100 transition-colors flex items-center gap-2">
                        <FileSpreadsheet size={18} /> CSV
                    </button>
                    <input ref={fileInputRef} type="file" accept=".csv,.xlsx,.xls" onChange={handleCSVImport} className="hidden" />
                </form>
            </div>

            {/* History Table */}
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
                <h3 className="text-sm font-bold text-slate-500 mb-4">{t('project_dashboard.transactions.history')}</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-slate-100">
                                <th className="px-4 py-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('project_dashboard.transactions.table.date')}</th>
                                <th className="px-4 py-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('project_dashboard.transactions.table.description')}</th>
                                <th className="px-4 py-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('project_dashboard.transactions.table.amount')}</th>
                                <th className="px-4 py-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('project_dashboard.transactions.table.actions')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {records.map(r => (
                                <motion.tr key={r.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-b border-slate-50 hover:bg-slate-50/50">
                                    <td className="px-4 py-3 text-sm font-bold text-slate-700">{r.date}</td>
                                    <td className="px-4 py-3 text-sm font-bold text-slate-700">{r.description || '-'}</td>
                                    <td className={`px-4 py-3 text-sm font-black ${r.type === 'revenue' ? 'text-brand' : 'text-red-500'}`}>
                                        {r.type === 'revenue' ? '+' : '-'}{r.amount} MAD    
                                    </td>
                                    <td className="px-4 py-3">
                                        <button onClick={() => handleDelete(r.id)} className="p-1.5 text-red-400 hover:bg-red-50 rounded-lg transition-colors">
                                            <Trash2 size={16} />
                                        </button>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                    {records.length === 0 && (
                        <p className="text-center py-10 text-slate-400 font-bold text-sm">{t('project_dashboard.transactions.no_records')}</p>
                    )}
                </div>
            </div>
        </div>
    );
}
