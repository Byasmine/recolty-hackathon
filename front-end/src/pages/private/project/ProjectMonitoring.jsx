import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Trash2, Bell, ClipboardCheck } from 'lucide-react';

export default function ProjectMonitoring() {
    const { t } = useTranslation();
    const { monitoring: records, setMonitoring: setRecords } = useOutletContext();
    const [form, setForm] = useState({
        type: 'observation', date: new Date().toISOString().split('T')[0], description: '', details: '', status: 'planned', notifications: true
    });

    const handleAdd = (e) => {
        e.preventDefault();
        setRecords([{ id: Date.now(), ...form }, ...records]);
        setForm({ type: 'observation', date: new Date().toISOString().split('T')[0], description: '', details: '', status: 'planned', notifications: true });
    };

    const handleDelete = (id) => setRecords(records.filter(r => r.id !== id));

    const interventionTypes = [
        { value: 'observation', label: 'Observation' },
        { value: 'irrigation', label: 'Irrigation' },
        { value: 'technical', label: t('project_dashboard.monitoring.type_technical') },
        { value: 'treatment', label: t('project_dashboard.monitoring.type_treatment') },
    ];

    const statusOptions = [
        { value: 'planned', label: t('project_dashboard.monitoring.status_planned') },
        { value: 'in_progress', label: t('project_dashboard.monitoring.status_in_progress') },
        { value: 'completed', label: t('project_dashboard.monitoring.status_completed') },
    ];

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-lg font-black text-slate-800 mb-1">{t('project_dashboard.monitoring.title')}</h2>
                <p className="text-slate-500 text-sm font-medium flex items-center gap-2">
                    <ClipboardCheck size={16} className="text-brand" />
                    {t('project_dashboard.monitoring.subtitle')}
                </p>
            </div>

            {/* Info Box */}
            <div className="bg-brand/5 border border-brand/10 rounded-2xl p-4">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">{t('project_dashboard.monitoring.features')}</p>
                <ul className="text-xs text-slate-500 font-medium space-y-1 list-disc list-inside">
                    <li>Intervention (Observation, Irrigation, Intervention technique, etc.)</li>
                    <li>{t('project_dashboard.monitoring.feature_date')}</li>
                    <li>{t('project_dashboard.monitoring.feature_desc')}</li>
                    <li>Notifications</li>
                </ul>
            </div>

            {/* Add Form */}
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
                <p className="text-sm font-bold text-brand mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-brand"></span>
                    {t('project_dashboard.monitoring.add_title')}
                </p>
                <form onSubmit={handleAdd} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Intervention</label>
                            <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-800 font-bold rounded-xl outline-none focus:border-brand transition-all">
                                {interventionTypes.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                            </select>
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('project_dashboard.monitoring.intervention_date')}</label>
                            <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })}
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-800 font-bold rounded-xl outline-none focus:border-brand transition-all" />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs text-slate-500 font-medium">{t('project_dashboard.monitoring.description_hint')}</label>
                        <input type="text" placeholder="Ex: Irrigation du secteur Nord" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-800 font-bold rounded-xl outline-none focus:border-brand focus:ring-2 focus:ring-brand/10 transition-all" />
                    </div>

                    <div className="space-y-1">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('project_dashboard.monitoring.details')}</label>
                        <textarea rows="3" placeholder={t('project_dashboard.monitoring.details_placeholder')} value={form.details} onChange={e => setForm({ ...form, details: e.target.value })}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-800 font-bold rounded-xl outline-none focus:border-brand focus:ring-2 focus:ring-brand/10 transition-all resize-none" />
                    </div>

                    <div className="flex flex-wrap items-center gap-6">
                        <div className="space-y-1">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('project_dashboard.monitoring.status')}</label>
                            <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-800 font-bold rounded-xl outline-none focus:border-brand transition-all">
                                {statusOptions.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
                            </select>
                        </div>
                        <label className="flex items-center gap-2 cursor-pointer mt-5">
                            <input type="checkbox" checked={form.notifications} onChange={e => setForm({ ...form, notifications: e.target.checked })}
                                className="w-4 h-4 rounded border-slate-300 text-brand focus:ring-brand bg-white" />
                            <span className="text-sm text-slate-500 font-medium flex items-center gap-1">
                                <Bell size={14} /> Notifications
                            </span>
                        </label>
                        <button type="submit" className="ml-auto px-8 py-3 bg-brand text-white font-black rounded-xl hover:bg-emerald-600 transition-colors shadow-lg shadow-brand/20">
                            {t('project_dashboard.monitoring.save_btn')}
                        </button>
                    </div>
                </form>
            </div>

            {/* History */}
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
                <h3 className="text-sm font-bold text-slate-500 mb-4 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                    {t('project_dashboard.monitoring.history')}
                </h3>
                <div className="space-y-3">
                    {records.map(r => (
                        <motion.div key={r.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                            className="bg-slate-50 rounded-2xl p-4 flex justify-between items-start hover:bg-slate-100 transition-colors border border-slate-100">
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="text-xs font-black text-brand uppercase">{r.type}</span>
                                    <span className="text-xs text-slate-400 font-medium">{r.date}</span>
                                    <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${r.status === 'completed' ? 'bg-brand/10 text-brand' :
                                            r.status === 'in_progress' ? 'bg-amber-500/10 text-amber-600' :
                                                'bg-blue-500/10 text-blue-500'
                                        }`}>{statusOptions.find(s => s.value === r.status)?.label}</span>
                                </div>
                                <p className="text-sm font-bold text-slate-800">{r.description || '-'}</p>
                                {r.details && <p className="text-xs text-slate-500 mt-1">{r.details}</p>}
                            </div>
                            <button onClick={() => handleDelete(r.id)} className="p-1.5 text-red-400 hover:bg-red-50 rounded-lg transition-colors">
                                <Trash2 size={16} />
                            </button>
                        </motion.div>
                    ))}
                    {records.length === 0 && (
                        <div className="text-center py-10 bg-slate-50 rounded-2xl">
                            <ClipboardCheck size={32} className="mx-auto text-slate-300 mb-2" />
                            <p className="text-slate-400 font-bold text-sm">{t('project_dashboard.monitoring.no_records')}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
