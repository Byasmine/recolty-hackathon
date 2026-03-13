import React, { useState, useRef } from 'react';
import { useOutletContext } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Trash2, FileSpreadsheet } from 'lucide-react';

export default function ProjectExtraTransactions() {
    const { t } = useTranslation();
    const { extra: records, setExtra: setRecords } = useOutletContext();
    const fileInputRef = useRef(null);
    const [form, setForm] = useState({
        amount: '', date: new Date().toISOString().split('T')[0], description: ''
    });

    const handleAdd = (e) => {
        e.preventDefault();
        setRecords([{ id: Date.now(), ...form }, ...records]);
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
                        amount: cols[0] || '0',
                        date: cols[1] || new Date().toISOString().split('T')[0],
                        description: cols[2] || '-'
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
            <h2 className="text-lg font-black text-slate-800 border-l-4 border-amber-500 pl-4">
                {t('project_dashboard.extra.title')}
            </h2>

            {/* Add Form */}
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
                <p className="text-sm font-bold text-slate-500 mb-4">{t('project_dashboard.extra.add_title')}</p>
                <form onSubmit={handleAdd} className="flex flex-wrap items-end gap-4">
                    <div className="space-y-1 flex-1 min-w-[120px]">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('project_dashboard.extra.amount')}</label>
                        <input required type="number" step="0.001" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-800 font-bold rounded-xl outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10 transition-all" />
                    </div>
                    <div className="space-y-1 w-40">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('project_dashboard.extra.date')}</label>
                        <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-800 font-bold rounded-xl outline-none focus:border-amber-500 transition-all" />
                    </div>
                    <div className="space-y-1 flex-1 min-w-[180px]">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('project_dashboard.extra.description')}</label>
                        <input type="text" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-800 font-bold rounded-xl outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10 transition-all" />
                    </div>
                    <button type="submit" className="px-8 py-3 bg-amber-500 text-white font-black rounded-xl hover:bg-amber-600 transition-colors shadow-lg shadow-amber-500/20">
                        {t('project_dashboard.extra.add_btn')}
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
                <h3 className="text-sm font-bold text-slate-500 mb-4">{t('project_dashboard.extra.history')}</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-slate-100">
                                <th className="px-4 py-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('project_dashboard.extra.table.date')}</th>
                                <th className="px-4 py-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('project_dashboard.extra.table.description')}</th>
                                <th className="px-4 py-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('project_dashboard.extra.table.amount')}</th>
                                <th className="px-4 py-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('project_dashboard.extra.table.actions')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {records.map(r => (
                                <motion.tr key={r.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-b border-slate-50 hover:bg-slate-50/50">
                                    <td className="px-4 py-3 text-sm font-bold text-slate-700">{r.date}</td>
                                    <td className="px-4 py-3 text-sm font-bold text-slate-700">{r.description || '-'}</td>
                                    <td className="px-4 py-3 text-sm font-black text-amber-500">-{r.amount} MAD</td>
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
                        <p className="text-center py-10 text-slate-400 font-bold text-sm">{t('project_dashboard.extra.no_records')}</p>
                    )}
                </div>
            </div>
        </div>
    );
}
