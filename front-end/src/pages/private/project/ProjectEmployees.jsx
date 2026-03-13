import React, { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
    Users, UserPlus, Trash2, Clock, CheckCircle2, XCircle,
    FileSpreadsheet, Banknote, Plus, CalendarDays, Filter
} from 'lucide-react';

// Simulate the global employee list (normally from context/API)
const globalEmployees = [
    { id: 1, name: 'Ahmed Mansour', phone: '+216 98 123 456', role: 'Ouvrier agricole' },
    { id: 2, name: 'Sami Ben Ali', phone: '+216 55 456 789', role: "Chef d'équipe" },
    { id: 3, name: 'Leila Trabelsi', phone: '+216 20 789 012', role: 'Technicienne' },
    { id: 4, name: 'Yassine Toumi', phone: '+216 99 234 567', role: 'Ouvrier agricole' },
];

const MONTHS_FR = [
    'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
];

export default function ProjectEmployees() {
    const { t } = useTranslation();
    const [employees, setEmployees] = useState([]);
    const [selectedId, setSelectedId] = useState('');
    const [salary, setSalary] = useState('');
    const [advanceEmpId, setAdvanceEmpId] = useState(null);
    const [advanceAmount, setAdvanceAmount] = useState('');
    const fileInputRef = useRef(null);

    // Filter state for pointage history
    const now = new Date();
    const [filterYear, setFilterYear] = useState(now.getFullYear());
    const [filterMonth, setFilterMonth] = useState(now.getMonth() + 1); // 1-based

    // Add employee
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
            const lines = ev.target.result.split('\n').filter(l => l.trim());
            const imported = [];
            for (let i = 1; i < lines.length; i++) {
                const cols = lines[i].split(/[,;]/).map(c => c.trim().replace(/^"(.*)"$/, '$1'));
                if (cols[0]) {
                    imported.push({
                        id: Date.now() + i,
                        name: cols[0] || '-', phone: cols[1] || '-', role: cols[2] || '-',
                        salary: parseFloat(cols[3]) || 0, pointage: [], advances: [],
                    });
                }
            }
            setEmployees([...imported, ...employees]);
        };
        reader.readAsText(file);
        e.target.value = '';
    };

    const handleDelete = (id) => setEmployees(employees.filter(e => e.id !== id));

    // Pointage
    const handleClockIn = (id) => {
        setEmployees(employees.map(emp => {
            if (emp.id !== id) return emp;
            const today = new Date().toISOString().split('T')[0];
            const now = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
            if (emp.pointage.find(p => p.date === today && !p.clockOut)) return emp;
            return { ...emp, pointage: [{ date: today, clockIn: now, clockOut: null }, ...emp.pointage] };
        }));
    };

    const handleClockOut = (id) => {
        setEmployees(employees.map(emp => {
            if (emp.id !== id) return emp;
            const today = new Date().toISOString().split('T')[0];
            const now = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
            return { ...emp, pointage: emp.pointage.map(p => p.date === today && !p.clockOut ? { ...p, clockOut: now } : p) };
        }));
    };

    // Advances
    const handleAddAdvance = (id) => {
        if (!advanceAmount || parseFloat(advanceAmount) <= 0) return;
        setEmployees(employees.map(emp => {
            if (emp.id !== id) return emp;
            return {
                ...emp,
                advances: [{ id: Date.now(), amount: parseFloat(advanceAmount), date: new Date().toISOString().split('T')[0] }, ...emp.advances]
            };
        }));
        setAdvanceAmount('');
        setAdvanceEmpId(null);
    };

    const getTodayStatus = (emp) => {
        const today = new Date().toISOString().split('T')[0];
        const todayEntry = emp.pointage?.find(p => p.date === today);
        if (!todayEntry) return 'absent';
        return todayEntry.clockOut ? 'done' : 'working';
    };

    const getTotalAdvances = (emp) => (emp.advances || []).reduce((sum, a) => sum + a.amount, 0);

    // All pointage entries for the selected year/month (across all employees)
    const filteredPointage = employees.flatMap(emp =>
        (emp.pointage || [])
            .filter(p => {
                const d = new Date(p.date);
                return d.getFullYear() === filterYear && (d.getMonth() + 1) === filterMonth;
            })
            .map(p => ({ ...p, empName: emp.name, empRole: emp.role }))
    ).sort((a, b) => new Date(b.date) - new Date(a.date));

    const availableEmployees = globalEmployees.filter(ge => !employees.find(e => e.id === ge.id));

    // Year options: current year and past 3 years
    const yearOptions = Array.from({ length: 4 }, (_, i) => now.getFullYear() - i);

    return (
        <div className="space-y-6">
            <h2 className="text-lg font-black text-slate-800 border-l-4 border-brand pl-4">
                {t('project_dashboard.employees.title')}
            </h2>

            {/* ─── Add Form ─── */}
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
                        <UserPlus size={18} /> {t('project_dashboard.employees.add_btn')}
                    </button>
                    <button type="button" onClick={() => fileInputRef.current?.click()}
                        className="px-6 py-3 bg-slate-50 border border-slate-200 text-slate-600 font-black rounded-xl hover:bg-slate-100 transition-colors flex items-center gap-2">
                        <FileSpreadsheet size={18} /> CSV
                    </button>
                    <input ref={fileInputRef} type="file" accept=".csv,.xlsx,.xls" onChange={handleCSVImport} className="hidden" />
                </form>
            </div>

            {/* ─── Employee List (no pointage details here) ─── */}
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
                                className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                                {/* Header row */}
                                <div className="flex items-center justify-between flex-wrap gap-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-brand/10 text-brand flex items-center justify-center font-black text-sm">{emp.name.charAt(0)}</div>
                                        <div>
                                            <p className="font-bold text-slate-800 text-sm">{emp.name}</p>
                                            <p className="text-xs text-slate-500 font-medium">{emp.role}</p>
                                        </div>
                                    </div>

                                    {/* Salary / Net */}
                                    <div className="flex items-center gap-4 text-xs">
                                        <div className="text-center">
                                            <p className="text-[10px] font-black text-slate-400 uppercase">{t('project_dashboard.employees.salary')}</p>
                                            <p className="font-black text-slate-800">{(emp.salary || 0).toFixed(3)}</p>
                                        </div>
                                        <div className="text-center">
                                            <p className="text-[10px] font-black text-amber-500 uppercase">{t('project_dashboard.employees.total_advances')}</p>
                                            <p className="font-black text-amber-500">{totalAdvances.toFixed(3)}</p>
                                        </div>
                                        <div className="text-center">
                                            <p className="text-[10px] font-black text-slate-400 uppercase">{t('project_dashboard.employees.net')}</p>
                                            <p className={`font-black ${netSalary >= 0 ? 'text-brand' : 'text-red-500'}`}>{netSalary.toFixed(3)}</p>
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex items-center gap-2">
                                        <span className={`text-[10px] font-black uppercase px-3 py-1 rounded-full ${status === 'working' ? 'bg-brand/10 text-brand' : status === 'done' ? 'bg-blue-500/10 text-blue-500' : 'bg-slate-200 text-slate-400'}`}>
                                            {status === 'working' ? t('project_dashboard.employees.status_working') : status === 'done' ? t('project_dashboard.employees.status_done') : t('project_dashboard.employees.status_absent')}
                                        </span>
                                        {status === 'absent' && (
                                            <button onClick={() => handleClockIn(emp.id)}
                                                className="p-2 bg-brand/10 text-brand hover:bg-brand/20 rounded-xl transition-colors" title="Pointer entrée">
                                                <CheckCircle2 size={16} />
                                            </button>
                                        )}
                                        {status === 'working' && (
                                            <button onClick={() => handleClockOut(emp.id)}
                                                className="p-2 bg-amber-500/10 text-amber-500 hover:bg-amber-500/20 rounded-xl transition-colors" title="Pointer sortie">
                                                <XCircle size={16} />
                                            </button>
                                        )}
                                        <button onClick={() => setAdvanceEmpId(advanceEmpId === emp.id ? null : emp.id)}
                                            className="p-2 bg-amber-500/10 text-amber-600 hover:bg-amber-500/20 rounded-xl transition-colors" title={t('project_dashboard.employees.give_advance')}>
                                            <Banknote size={16} />
                                        </button>
                                        <button onClick={() => handleDelete(emp.id)} className="p-2 text-red-400 hover:bg-red-50 rounded-xl transition-colors">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>

                                {/* Today's clock times */}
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

                                {/* Advance form */}
                                {advanceEmpId === emp.id && (
                                    <div className="mt-3 pt-3 border-t border-slate-200">
                                        <p className="text-xs font-bold text-amber-600 mb-2 flex items-center gap-1.5"><Banknote size={14} /> {t('project_dashboard.employees.give_advance')}</p>
                                        <div className="flex items-end gap-3">
                                            <input type="number" step="0.001" placeholder="0.000" value={advanceAmount} onChange={e => setAdvanceAmount(e.target.value)}
                                                className="flex-1 px-4 py-2.5 bg-white border border-slate-200 text-slate-800 font-bold rounded-xl outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10 text-sm" />
                                            <button onClick={() => handleAddAdvance(emp.id)}
                                                className="px-6 py-2.5 bg-amber-500 text-white font-black rounded-xl hover:bg-amber-600 transition-colors text-sm flex items-center gap-1.5 shadow-lg shadow-amber-500/20">
                                                <Plus size={14} /> {t('project_dashboard.employees.add_advance_btn')}
                                            </button>
                                        </div>
                                        {emp.advances?.length > 0 && (
                                            <div className="mt-2 space-y-1">
                                                {emp.advances.map(adv => (
                                                    <div key={adv.id} className="flex justify-between items-center bg-white rounded-lg px-3 py-1.5 text-xs border border-slate-100">
                                                        <span className="text-slate-500">{adv.date}</span>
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

            {/* ─── Pointage History (separate section) ─── */}
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
                <div className="flex items-center gap-3 mb-5 flex-wrap">
                    <CalendarDays size={20} className="text-brand" />
                    <h3 className="text-base font-black text-slate-800">{t('project_dashboard.employees.pointage_history')}</h3>

                    {/* Year filter */}
                    <div className="ml-auto flex items-center gap-2 flex-wrap">
                        <Filter size={14} className="text-slate-400" />
                        <select value={filterYear} onChange={e => setFilterYear(parseInt(e.target.value))}
                            className="px-3 py-2 bg-slate-50 border border-slate-200 text-slate-700 font-bold text-sm rounded-xl outline-none focus:border-brand transition-all">
                            {yearOptions.map(y => <option key={y} value={y}>{y}</option>)}
                        </select>
                        {/* Month filter */}
                        <select value={filterMonth} onChange={e => setFilterMonth(parseInt(e.target.value))}
                            className="px-3 py-2 bg-slate-50 border border-slate-200 text-slate-700 font-bold text-sm rounded-xl outline-none focus:border-brand transition-all">
                            {MONTHS_FR.map((m, i) => <option key={i + 1} value={i + 1}>{m}</option>)}
                        </select>
                    </div>
                </div>

                {/* Results summary */}
                <p className="text-xs text-slate-400 font-medium mb-4">
                    {filteredPointage.length} pointage(s) trouvé(s) — <span className="text-brand font-bold">{MONTHS_FR[filterMonth - 1]} {filterYear}</span>
                </p>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-slate-100">
                                <th className="px-4 py-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('project_dashboard.employees.name')}</th>
                                <th className="px-4 py-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('project_dashboard.employees.pointage_date')}</th>
                                <th className="px-4 py-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('project_dashboard.employees.clock_in')}</th>
                                <th className="px-4 py-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('project_dashboard.employees.clock_out')}</th>
                                <th className="px-4 py-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('project_dashboard.employees.pointage_status')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredPointage.map((p, idx) => (
                                <motion.tr key={idx} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-b border-slate-50 hover:bg-slate-50/60">
                                    <td className="px-4 py-3">
                                        <div>
                                            <p className="text-sm font-bold text-slate-800">{p.empName}</p>
                                            <p className="text-xs text-slate-400">{p.empRole}</p>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 text-sm font-bold text-slate-700">{p.date}</td>
                                    <td className="px-4 py-3">
                                        <span className="flex items-center gap-1 text-sm font-bold text-brand">
                                            <Clock size={12} /> {p.clockIn}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3">
                                        {p.clockOut ? (
                                            <span className="flex items-center gap-1 text-sm font-bold text-amber-500">
                                                <Clock size={12} /> {p.clockOut}
                                            </span>
                                        ) : (
                                            <span className="text-xs text-slate-400 font-medium">—</span>
                                        )}
                                    </td>
                                    <td className="px-4 py-3">
                                        <span className={`text-[10px] font-black uppercase px-3 py-1 rounded-full ${p.clockOut ? 'bg-blue-500/10 text-blue-500' : 'bg-brand/10 text-brand'}`}>
                                            {p.clockOut ? t('project_dashboard.employees.status_done') : t('project_dashboard.employees.status_working')}
                                        </span>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                    {filteredPointage.length === 0 && (
                        <div className="text-center py-12">
                            <CalendarDays size={32} className="mx-auto text-slate-200 mb-2" />
                            <p className="text-slate-400 font-bold text-sm">{t('project_dashboard.employees.no_pointage')}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
