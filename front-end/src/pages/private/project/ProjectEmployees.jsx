import React, { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Users, UserPlus, Trash2, Clock, CheckCircle2, XCircle, FileSpreadsheet, Banknote, Plus } from 'lucide-react';

// Simulate the global employee list (normally from context/API)
const globalEmployees = [
    { id: 1, name: 'Ahmed Mansour', phone: '+216 98 123 456', role: 'Ouvrier agricole' },
    { id: 2, name: 'Sami Ben Ali', phone: '+216 55 456 789', role: 'Chef d\'équipe' },
    { id: 3, name: 'Leila Trabelsi', phone: '+216 20 789 012', role: 'Technicienne' },
    { id: 4, name: 'Yassine Toumi', phone: '+216 99 234 567', role: 'Ouvrier agricole' },
];

export default function ProjectEmployees() {
    const { t } = useTranslation();
    const [employees, setEmployees] = useState([]);
    const [selectedId, setSelectedId] = useState('');
    const [salary, setSalary] = useState('');
    const [advanceEmpId, setAdvanceEmpId] = useState(null);
    const [advanceAmount, setAdvanceAmount] = useState('');
    const fileInputRef = useRef(null);

    // Add employee from select
    const handleAdd = (e) => {
        e.preventDefault();
        const emp = globalEmployees.find(e => e.id === parseInt(selectedId));
        if (!emp || employees.find(e => e.id === emp.id)) return;
        setEmployees([{ ...emp, salary: parseFloat(salary) || 0, pointage: [], advances: [] }, ...employees]);
        setSelectedId('');
        setSalary('');
    };

    // CSV import
    const handleCSVImport = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            const text = ev.target.result;
            const lines = text.split('\n').filter(l => l.trim());
            const imported = [];
            for (let i = 1; i < lines.length; i++) {
                const cols = lines[i].split(/[,;]/).map(c => c.trim().replace(/^"(.*)"$/, '$1'));
                if (cols[0]) {
                    imported.push({
                        id: Date.now() + i,
                        name: cols[0] || '-',
                        phone: cols[1] || '-',
                        role: cols[2] || '-',
                        salary: parseFloat(cols[3]) || 0,
                        pointage: [],
                        advances: [],
                    });
                }
            }
            setEmployees([...imported, ...employees]);
        };
        reader.readAsText(file);
        e.target.value = '';
    };

    // Delete employee
    const handleDelete = (id) => setEmployees(employees.filter(e => e.id !== id));

    // Pointage - clock in
    const handleClockIn = (id) => {
        setEmployees(employees.map(emp => {
            if (emp.id !== id) return emp;
            const today = new Date().toISOString().split('T')[0];
            const now = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
            const existing = emp.pointage.find(p => p.date === today && !p.clockOut);
            if (existing) return emp;
            return { ...emp, pointage: [{ date: today, clockIn: now, clockOut: null }, ...emp.pointage] };
        }));
    };

    // Pointage - clock out
    const handleClockOut = (id) => {
        setEmployees(employees.map(emp => {
            if (emp.id !== id) return emp;
            const today = new Date().toISOString().split('T')[0];
            const now = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
            return {
                ...emp,
                pointage: emp.pointage.map(p =>
                    p.date === today && !p.clockOut ? { ...p, clockOut: now } : p
                )
            };
        }));
    };

    // Add advance
    const handleAddAdvance = (id) => {
        if (!advanceAmount || parseFloat(advanceAmount) <= 0) return;
        setEmployees(employees.map(emp => {
            if (emp.id !== id) return emp;
            return {
                ...emp,
                advances: [
                    { id: Date.now(), amount: parseFloat(advanceAmount), date: new Date().toISOString().split('T')[0] },
                    ...emp.advances
                ]
            };
        }));
        setAdvanceAmount('');
        setAdvanceEmpId(null);
    };

    // Check today's status
    const getTodayStatus = (emp) => {
        const today = new Date().toISOString().split('T')[0];
        const todayEntry = emp.pointage?.find(p => p.date === today);
        if (!todayEntry) return 'absent';
        if (todayEntry.clockOut) return 'done';
        return 'working';
    };

    // Total advances for an employee
    const getTotalAdvances = (emp) => (emp.advances || []).reduce((sum, a) => sum + a.amount, 0);

    // Available employees (not yet assigned)
    const availableEmployees = globalEmployees.filter(ge => !employees.find(e => e.id === ge.id));

    return (
        <div className="space-y-6">
            <h2 className="text-lg font-black text-slate-800 border-l-4 border-brand pl-4">
                {t('project_dashboard.employees.title')}
            </h2>

            {/* Add Form */}
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
                <p className="text-sm font-bold text-slate-500 mb-4">{t('project_dashboard.employees.add_title')}</p>
                <form onSubmit={handleAdd} className="flex flex-wrap items-end gap-4">
                    <div className="space-y-1 flex-1 min-w-[220px]">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('project_dashboard.employees.name')}</label>
                        <select required value={selectedId} onChange={e => setSelectedId(e.target.value)}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-800 font-bold rounded-xl outline-none focus:border-brand focus:ring-2 focus:ring-brand/10 transition-all">
                            <option value="">{t('project_dashboard.employees.select_placeholder')}</option>
                            {availableEmployees.map(emp => (
                                <option key={emp.id} value={emp.id}>{emp.name} — {emp.role}</option>
                            ))}
                        </select>
                    </div>
                    <div className="space-y-1 w-44">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('project_dashboard.employees.salary')}</label>
                        <input required type="number" step="0.001" placeholder="0.000" value={salary} onChange={e => setSalary(e.target.value)}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-800 font-bold rounded-xl outline-none focus:border-brand focus:ring-2 focus:ring-brand/10 transition-all" />
                    </div>
                    <button type="submit" className="px-8 py-3 bg-brand text-white font-black rounded-xl hover:bg-emerald-600 transition-colors shadow-lg shadow-brand/20 flex items-center gap-2">
                        <UserPlus size={18} />
                        {t('project_dashboard.employees.add_btn')}
                    </button>
                    <button type="button" onClick={() => fileInputRef.current?.click()}
                        className="px-6 py-3 bg-slate-50 border border-slate-200 text-slate-600 font-black rounded-xl hover:bg-slate-100 transition-colors flex items-center gap-2">
                        <FileSpreadsheet size={18} />
                        CSV
                    </button>
                    <input ref={fileInputRef} type="file" accept=".csv,.xlsx,.xls" onChange={handleCSVImport} className="hidden" />
                </form>
            </div>

            {/* Employee List with Pointage & Advances */}
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                    <Users size={18} className="text-slate-400" />
                    <h3 className="text-sm font-bold text-slate-500">{t('project_dashboard.employees.list_title')}</h3>
                    <span className="ml-auto text-xs font-black text-brand bg-brand/10 px-3 py-1 rounded-full">{employees.length}</span>
                </div>
                <div className="space-y-3">
                    {employees.map(emp => {
                        const status = getTodayStatus(emp);
                        const todayEntry = emp.pointage?.find(p => p.date === new Date().toISOString().split('T')[0]);
                        const totalAdvances = getTotalAdvances(emp);
                        const netSalary = (emp.salary || 0) - totalAdvances;
                        return (
                            <motion.div key={emp.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                                className="bg-slate-50 rounded-2xl p-4 border border-slate-100 hover:bg-slate-100/50 transition-colors">
                                {/* Main Row */}
                                <div className="flex items-center justify-between flex-wrap gap-3">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-brand/10 text-brand flex items-center justify-center font-black text-sm">
                                            {emp.name.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-800 text-sm">{emp.name}</p>
                                            <p className="text-xs text-slate-500 font-medium">{emp.role}</p>
                                        </div>
                                    </div>

                                    {/* Salary Info */}
                                    <div className="flex items-center gap-4 text-xs">
                                        <div className="text-center">
                                            <p className="text-[10px] font-black text-slate-400 uppercase">{t('project_dashboard.employees.salary')}</p>
                                            <p className="font-black text-slate-800">{(emp.salary || 0).toFixed(3)} TND</p>
                                        </div>
                                        <div className="text-center">
                                            <p className="text-[10px] font-black text-amber-500 uppercase">{t('project_dashboard.employees.total_advances')}</p>
                                            <p className="font-black text-amber-500">{totalAdvances.toFixed(3)} TND</p>
                                        </div>
                                        <div className="text-center">
                                            <p className="text-[10px] font-black text-slate-400 uppercase">{t('project_dashboard.employees.net')}</p>
                                            <p className={`font-black ${netSalary >= 0 ? 'text-brand' : 'text-red-500'}`}>{netSalary.toFixed(3)} TND</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        {/* Pointage Status Badge */}
                                        <span className={`text-[10px] font-black uppercase px-3 py-1 rounded-full ${status === 'working' ? 'bg-brand/10 text-brand' :
                                            status === 'done' ? 'bg-blue-500/10 text-blue-500' :
                                                'bg-slate-200 text-slate-400'
                                            }`}>
                                            {status === 'working' ? t('project_dashboard.employees.status_working') :
                                                status === 'done' ? t('project_dashboard.employees.status_done') :
                                                    t('project_dashboard.employees.status_absent')}
                                        </span>

                                        {/* Clock In */}
                                        {status === 'absent' && (
                                            <button onClick={() => handleClockIn(emp.id)}
                                                className="p-2 bg-brand/10 text-brand hover:bg-brand/20 rounded-xl transition-colors" title="Pointer entrée">
                                                <CheckCircle2 size={16} />
                                            </button>
                                        )}
                                        {/* Clock Out */}
                                        {status === 'working' && (
                                            <button onClick={() => handleClockOut(emp.id)}
                                                className="p-2 bg-amber-500/10 text-amber-500 hover:bg-amber-500/20 rounded-xl transition-colors" title="Pointer sortie">
                                                <XCircle size={16} />
                                            </button>
                                        )}

                                        {/* Advance Button */}
                                        <button onClick={() => setAdvanceEmpId(advanceEmpId === emp.id ? null : emp.id)}
                                            className="p-2 bg-amber-500/10 text-amber-600 hover:bg-amber-500/20 rounded-xl transition-colors" title={t('project_dashboard.employees.give_advance')}>
                                            <Banknote size={16} />
                                        </button>

                                        {/* Delete */}
                                        <button onClick={() => handleDelete(emp.id)} className="p-2 text-red-400 hover:bg-red-50 rounded-xl transition-colors">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>

                                {/* Pointage times */}
                                {todayEntry && (
                                    <div className="mt-3 pt-3 border-t border-slate-200 flex gap-6 text-xs font-medium text-slate-500">
                                        <span className="flex items-center gap-1">
                                            <Clock size={12} className="text-brand" /> {t('project_dashboard.employees.clock_in')}: <strong className="text-slate-700">{todayEntry.clockIn}</strong>
                                        </span>
                                        {todayEntry.clockOut && (
                                            <span className="flex items-center gap-1">
                                                <Clock size={12} className="text-amber-500" /> {t('project_dashboard.employees.clock_out')}: <strong className="text-slate-700">{todayEntry.clockOut}</strong>
                                            </span>
                                        )}
                                    </div>
                                )}

                                {/* Advance Form */}
                                {advanceEmpId === emp.id && (
                                    <div className="mt-3 pt-3 border-t border-slate-200">
                                        <div className="flex items-center gap-3">
                                            <Banknote size={16} className="text-amber-500" />
                                            <span className="text-xs font-bold text-slate-600">{t('project_dashboard.employees.give_advance')}</span>
                                        </div>
                                        <div className="flex items-end gap-3 mt-2">
                                            <input type="number" step="0.001" placeholder="0.000" value={advanceAmount}
                                                onChange={e => setAdvanceAmount(e.target.value)}
                                                className="flex-1 px-4 py-2.5 bg-white border border-slate-200 text-slate-800 font-bold rounded-xl outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10 text-sm" />
                                            <button onClick={() => handleAddAdvance(emp.id)}
                                                className="px-6 py-2.5 bg-amber-500 text-white font-black rounded-xl hover:bg-amber-600 transition-colors text-sm flex items-center gap-1.5 shadow-lg shadow-amber-500/20">
                                                <Plus size={14} /> {t('project_dashboard.employees.add_advance_btn')}
                                            </button>
                                        </div>

                                        {/* Advance History */}
                                        {emp.advances?.length > 0 && (
                                            <div className="mt-3 space-y-1.5">
                                                {emp.advances.map(adv => (
                                                    <div key={adv.id} className="flex justify-between items-center bg-white rounded-lg px-3 py-2 text-xs border border-slate-100">
                                                        <span className="text-slate-500 font-medium">{adv.date}</span>
                                                        <span className="font-black text-amber-500">-{adv.amount.toFixed(3)} TND</span>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </motion.div>
                        );
                    })}
                    {employees.length === 0 && (
                        <p className="text-center py-10 text-slate-400 font-bold text-sm">{t('project_dashboard.employees.no_employees')}</p>
                    )}
                </div>
            </div>
        </div>
    );
}
