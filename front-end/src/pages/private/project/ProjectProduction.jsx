import React, { useRef } from 'react';
import { useOutletContext } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Trash2, Camera, FileSpreadsheet } from 'lucide-react';

export default function ProjectProduction() {
    const { t } = useTranslation();
    const { production: records, setProduction: setRecords } = useOutletContext();
    const fileInputRef = useRef(null);
    const [form, setForm] = React.useState({
        quantity: '', unit: 'unités', price: '', date: new Date().toISOString().split('T')[0]
    });

    const handleAdd = (e) => {
        e.preventDefault();
        const revenue = (parseFloat(form.quantity) || 0) * (parseFloat(form.price) || 0);
        setRecords([{
            id: Date.now(), ...form, revenue: revenue.toFixed(3), product: `${form.quantity} ${form.unit}`
        }, ...records]);
        setForm({ quantity: '', unit: 'unités', price: '', date: new Date().toISOString().split('T')[0] });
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
                    const qty = parseFloat(cols[0]) || 0;
                    const price = parseFloat(cols[2]) || 0;
                    imported.push({
                        id: Date.now() + i, quantity: cols[0], unit: cols[1] || 'unités', price: cols[2] || '0',
                        date: cols[3] || new Date().toISOString().split('T')[0],
                        revenue: (qty * price).toFixed(3), product: `${cols[0]} ${cols[1] || 'unités'}`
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
                {t('project_dashboard.production.title')}
            </h2>

            {/* Add Form */}
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
                <p className="text-sm font-bold text-slate-500 mb-4">{t('project_dashboard.production.add_title')}</p>
                <form onSubmit={handleAdd} className="flex flex-wrap items-end gap-4">
                    <div className="space-y-1 flex-1 min-w-[120px]">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('project_dashboard.production.quantity')}</label>
                        <input required type="number" value={form.quantity} onChange={e => setForm({ ...form, quantity: e.target.value })}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-800 font-bold rounded-xl outline-none focus:border-brand focus:ring-2 focus:ring-brand/10 transition-all" />
                    </div>
                    <div className="space-y-1 w-28">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('project_dashboard.production.unit')}</label>
                        <select value={form.unit} onChange={e => setForm({ ...form, unit: e.target.value })}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-800 font-bold rounded-xl outline-none focus:border-brand transition-all">
                            <option value="unités">unités</option>
                            <option value="kg">kg</option>
                            <option value="tonnes">tonnes</option>
                            <option value="litres">litres</option>
                        </select>
                    </div>
                    <div className="space-y-1 flex-1 min-w-[120px]">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('project_dashboard.production.price')}</label>
                        <input required type="number" step="0.001" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-800 font-bold rounded-xl outline-none focus:border-brand focus:ring-2 focus:ring-brand/10 transition-all" />
                    </div>
                    <div className="space-y-1 w-40">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('project_dashboard.production.date')}</label>
                        <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-800 font-bold rounded-xl outline-none focus:border-brand transition-all" />
                    </div>
                    <button type="button" className="px-4 py-3 bg-slate-50 border border-slate-200 text-slate-400 font-bold rounded-xl hover:bg-slate-100 transition-colors">
                        <Camera size={18} />
                    </button>
                    <button type="submit" className="px-8 py-3 bg-brand text-white font-black rounded-xl hover:bg-emerald-600 transition-colors shadow-lg shadow-brand/20">
                        {t('project_dashboard.production.add_btn')}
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
                <h3 className="text-sm font-bold text-slate-500 mb-4">{t('project_dashboard.production.history')}</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-slate-100">
                                <th className="px-4 py-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('project_dashboard.production.table.date')}</th>
                                <th className="px-4 py-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('project_dashboard.production.table.invoice')}</th>
                                <th className="px-4 py-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('project_dashboard.production.table.product')}</th>
                                <th className="px-4 py-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">+ {t('project_dashboard.production.table.revenue')}</th>
                                <th className="px-4 py-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('project_dashboard.production.table.actions')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {records.map(r => (
                                <motion.tr key={r.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-b border-slate-50 hover:bg-slate-50/50">
                                    <td className="px-4 py-3 text-sm font-bold text-slate-700">{r.date}</td>
                                    <td className="px-4 py-3 text-sm font-bold text-slate-400">-</td>
                                    <td className="px-4 py-3 text-sm font-bold text-slate-700">{r.product}</td>
                                    <td className="px-4 py-3 text-sm font-black text-brand">+{r.revenue} MAD</td>   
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
                        <p className="text-center py-10 text-slate-400 font-bold text-sm">{t('project_dashboard.production.no_records')}</p>
                    )}
                </div>
            </div>
        </div>
    );
}
