import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Plus, Trash2, Camera } from 'lucide-react';

export default function ProjectProduction() {
    const { t } = useTranslation();
    const [records, setRecords] = useState([]);
    const [form, setForm] = useState({
        quantity: '', unit: 'unités', price: '', date: new Date().toISOString().split('T')[0]
    });

    const handleAdd = (e) => {
        e.preventDefault();
        const revenue = (parseFloat(form.quantity) || 0) * (parseFloat(form.price) || 0);
        setRecords([{
            id: Date.now(),
            ...form,
            revenue: revenue.toFixed(3),
            product: `${form.quantity} ${form.unit}`
        }, ...records]);
        setForm({ quantity: '', unit: 'unités', price: '', date: new Date().toISOString().split('T')[0] });
    };

    const handleDelete = (id) => setRecords(records.filter(r => r.id !== id));

    return (
        <div className="space-y-8">
            <h2 className="text-xl font-black text-white border-l-4 border-emerald-500 pl-4">
                {t('project_dashboard.production.title')}
            </h2>

            {/* Add Form */}
            <div className="bg-slate-800 rounded-3xl p-6 border border-slate-700/50">
                <p className="text-sm font-bold text-slate-400 mb-4">{t('project_dashboard.production.add_title')}</p>
                <form onSubmit={handleAdd} className="flex flex-wrap items-end gap-4">
                    <div className="space-y-1 flex-1 min-w-[120px]">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{t('project_dashboard.production.quantity')}</label>
                        <input required type="number" value={form.quantity} onChange={e => setForm({ ...form, quantity: e.target.value })}
                            className="w-full px-4 py-3 bg-slate-700 border border-slate-600 text-white font-bold rounded-xl outline-none focus:border-emerald-500 transition-colors" />
                    </div>
                    <div className="space-y-1 w-28">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{t('project_dashboard.production.unit')}</label>
                        <select value={form.unit} onChange={e => setForm({ ...form, unit: e.target.value })}
                            className="w-full px-4 py-3 bg-slate-700 border border-slate-600 text-white font-bold rounded-xl outline-none focus:border-emerald-500 transition-colors">
                            <option value="unités">unités</option>
                            <option value="kg">kg</option>
                            <option value="tonnes">tonnes</option>
                            <option value="litres">litres</option>
                        </select>
                    </div>
                    <div className="space-y-1 flex-1 min-w-[120px]">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{t('project_dashboard.production.price')}</label>
                        <input required type="number" step="0.001" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })}
                            className="w-full px-4 py-3 bg-slate-700 border border-slate-600 text-white font-bold rounded-xl outline-none focus:border-emerald-500 transition-colors" />
                    </div>
                    <div className="space-y-1 w-40">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{t('project_dashboard.production.date')}</label>
                        <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })}
                            className="w-full px-4 py-3 bg-slate-700 border border-slate-600 text-white font-bold rounded-xl outline-none focus:border-emerald-500 transition-colors" />
                    </div>
                    <button type="button" className="px-4 py-3 bg-slate-700 border border-slate-600 text-slate-400 font-bold rounded-xl hover:bg-slate-600 transition-colors">
                        <Camera size={18} />
                    </button>
                    <button type="submit" className="px-8 py-3 bg-emerald-500 text-white font-black rounded-xl hover:bg-emerald-600 transition-colors shadow-lg shadow-emerald-500/20">
                        {t('project_dashboard.production.add_btn')}
                    </button>
                </form>
            </div>

            {/* History Table */}
            <div className="bg-slate-800 rounded-3xl p-6 border border-slate-700/50">
                <h3 className="text-sm font-bold text-slate-400 mb-4">{t('project_dashboard.production.history')}</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-slate-700">
                                <th className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest">{t('project_dashboard.production.table.date')}</th>
                                <th className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest">{t('project_dashboard.production.table.invoice')}</th>
                                <th className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest">{t('project_dashboard.production.table.product')}</th>
                                <th className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest">+ {t('project_dashboard.production.table.revenue')}</th>
                                <th className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest">{t('project_dashboard.production.table.actions')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {records.map(r => (
                                <motion.tr key={r.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-b border-slate-700/50 hover:bg-slate-700/30">
                                    <td className="px-4 py-3 text-sm font-bold text-slate-300">{r.date}</td>
                                    <td className="px-4 py-3 text-sm font-bold text-slate-400">-</td>
                                    <td className="px-4 py-3 text-sm font-bold text-slate-300">{r.product}</td>
                                    <td className="px-4 py-3 text-sm font-black text-emerald-400">+{r.revenue} TND</td>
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
                        <p className="text-center py-10 text-slate-500 font-bold text-sm">{t('project_dashboard.production.no_records')}</p>
                    )}
                </div>
            </div>
        </div>
    );
}
