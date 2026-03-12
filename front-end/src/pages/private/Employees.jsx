import React from 'react';
import { Users, UserPlus, Search, Filter, Phone, Mail, MapPin, Calendar, MoreVertical, ShieldCheck, Clock } from 'lucide-react';

const employees = [
    { id: 1, name: 'Ahmed Mansour', role: 'Chef d\'équipe', team: 'Récolte', phone: '+216 98 123 456', status: 'Sur place', task: 'Supervision zone 4' },
    { id: 2, name: 'Sami Ben Ali', role: 'Ouvrier Qualifié', team: 'Irrigation', phone: '+216 55 456 789', status: 'Sur place', task: 'Maintenance pompes' },
    { id: 3, name: 'Leila Trabelsi', role: 'Saisonnière', team: 'Récolte', phone: '+216 20 789 012', status: 'Absent', task: 'Repos' },
    { id: 4, name: 'Yassine Toumi', role: 'Ouvrier', team: 'Traitement', phone: '+216 99 234 567', status: 'En route', task: 'Fertilisation Serre 2' },
];

export default function Employees() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-black text-slate-800 tracking-tight">Main d'Œuvre & Employés</h1>
                    <p className="text-slate-500 font-medium text-sm">Suivez les présences et gérez le planning de vos équipes.</p>
                </div>
                <button className="btn-primary group">
                    <UserPlus size={20} />
                    Ajouter un employé
                </button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="card-widget flex items-center gap-4 bg-emerald-50 border-none shadow-none">
                    <div className="w-12 h-12 rounded-2xl bg-brand text-white flex items-center justify-center">
                        <Users size={24} />
                    </div>
                    <div>
                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Total Équipe</p>
                        <p className="text-2xl font-black text-slate-800">15</p>
                    </div>
                </div>
                <div className="card-widget flex items-center gap-4 bg-blue-50 border-none shadow-none">
                    <div className="w-12 h-12 rounded-2xl bg-blue-500 text-white flex items-center justify-center">
                        <ShieldCheck size={24} />
                    </div>
                    <div>
                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Présents ce jour</p>
                        <p className="text-2xl font-black text-slate-800">12</p>
                    </div>
                </div>
                <div className="card-widget flex items-center gap-4 bg-amber-50 border-none shadow-none">
                    <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center">
                        <Clock size={24} />
                    </div>
                    <div>
                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Heures totales</p>
                        <p className="text-2xl font-black text-slate-800">96h</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Search & Filter */}
                <div className="lg:col-span-4 flex gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input type="text" placeholder="Rechercher un employé..." className="w-full h-12 pl-12 pr-4 bg-white border border-slate-100 rounded-2xl outline-none font-medium text-sm shadow-sm" />
                    </div>
                    <button className="w-12 h-12 flex items-center justify-center bg-white rounded-2xl border border-slate-100 text-slate-400 hover:text-brand transition-all shadow-sm">
                        <Filter size={18} />
                    </button>
                </div>

                {/* Employee Table/Cards */}
                <div className="lg:col-span-4 overflow-hidden rounded-[2.5rem] border border-slate-100 bg-white shadow-sm">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50/50 border-b border-slate-50">
                            <tr>
                                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Employé</th>
                                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Rôle & Équipe</th>
                                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Statut</th>
                                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Mission Actuelle</th>
                                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {employees.map(emp => (
                                <tr key={emp.id} className="hover:bg-slate-50/50 transition-all group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-black text-slate-400">
                                                {emp.name.split(' ').map(n => n[0]).join('')}
                                            </div>
                                            <div>
                                                <p className="font-bold text-slate-800 text-sm">{emp.name}</p>
                                                <p className="text-xs text-slate-400">{emp.phone}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <p className="font-bold text-slate-700 text-sm leading-none">{emp.role}</p>
                                        <span className="text-[10px] font-black text-brand uppercase tracking-widest">{emp.team}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${emp.status === 'Sur place' ? 'bg-emerald-50 text-emerald-600' :
                                                emp.status === 'Absent' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'
                                            }`}>
                                            {emp.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <p className="text-xs text-slate-500 font-medium">{emp.task}</p>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-2 text-slate-400 hover:text-brand bg-slate-50 rounded-lg"><Phone size={14} /></button>
                                            <button className="p-2 text-slate-400 hover:text-brand bg-slate-50 rounded-lg"><MoreVertical size={14} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
