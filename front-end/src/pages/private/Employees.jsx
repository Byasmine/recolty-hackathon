import React, { useState, useRef } from 'react';
import {
    Users, UserPlus, Search, Filter, Phone,
    MoreVertical, ShieldCheck, Clock, FileSpreadsheet,
    Upload, X, Trash2, Edit2, CheckCircle2, AlertCircle,
    MapPin, Fingerprint
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Employees() {
    const { t } = useTranslation();
    // Initial data with the new required fields
    const [employeeList, setEmployeeList] = useState([
        { id: 1, name: 'Ahmed Mansour', phone: '+216 98 123 456', status: 'working', cin: '09876543', address: 'Béja Nord, Rue de la Gare', image: null },
        { id: 2, name: 'Sami Ben Ali', phone: '+216 55 456 789', status: 'working', cin: '07654321', address: 'Teboursouk, Béja', image: null },
        { id: 3, name: 'Leila Trabelsi', phone: '+216 20 789 012', status: 'left', cin: '05432109', address: 'Béja Sud, Cité El Khadhra', image: null },
        { id: 4, name: 'Yassine Toumi', phone: '+216 99 234 567', status: 'working', cin: '11223344', address: 'Medjez El Bab, Béja', image: null },
    ]);

    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isImportModalOpen, setIsImportModalOpen] = useState(false);
    const fileInputRef = useRef(null);

    // Employee States
    const [newEmployee, setNewEmployee] = useState({
        name: '', phone: '', cin: '', address: '', status: 'working'
    });

    const [editingEmployee, setEditingEmployee] = useState(null);

    const handleAddEmployee = (e) => {
        e.preventDefault();
        const id = employeeList.length > 0 ? Math.max(...employeeList.map(e => e.id)) + 1 : 1;
        setEmployeeList([{ ...newEmployee, id }, ...employeeList]);
        setNewEmployee({ name: '', phone: '', cin: '', address: '', status: 'working' });
        setIsModalOpen(false);
    };

    const handleEditClick = (emp) => {
        setEditingEmployee({ ...emp });
        setIsEditModalOpen(true);
    };

    const handleUpdateEmployee = (e) => {
        e.preventDefault();
        setEmployeeList(employeeList.map(emp =>
            emp.id === editingEmployee.id ? editingEmployee : emp
        ));
        setIsEditModalOpen(false);
        setEditingEmployee(null);
    };

    const handleDelete = (id) => {
        if (window.confirm("Êtes-vous sûr de vouloir supprimer cet employé ?")) {
            setEmployeeList(employeeList.filter(emp => emp.id !== id));
        }
    };

    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Simulation of file processing
            console.log("Fichier détecté:", file.name);
            alert(`Simulation: Importation de ${file.name} réussie !`);
            setIsImportModalOpen(false);
        }
    };

    const filteredEmployees = employeeList.filter(emp =>
        emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.cin.includes(searchTerm) ||
        emp.phone.includes(searchTerm)
    );

    return (
        <div className="space-y-8 pb-20 animate-in fade-in duration-700">
            {/* Header Section */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
                <div>
                    <h1 className="text-3xl font-black text-slate-800 tracking-tight">{t('employees.title')}</h1>
                    <p className="text-slate-500 font-medium">{t('employees.subtitle')}</p>
                </div>
                <div className="flex gap-3 w-full lg:w-auto">
                    <button
                        onClick={() => setIsImportModalOpen(true)}
                        className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-6 py-3.5 bg-white border border-slate-100 text-slate-600 font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-slate-50 transition-all shadow-sm"
                    >
                        <FileSpreadsheet size={18} className="text-emerald-500" />
                        {t('employees.import_btn')}
                    </button>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-6 py-3.5 bg-brand text-white font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-emerald-600 transition-all shadow-lg shadow-brand/20"
                    >
                        <UserPlus size={18} />
                        {t('employees.add_btn')}
                    </button>
                </div>
            </div>

            {/* Advanced Search & Filter Bar */}
            <div className="bg-white p-4 rounded-[32px] border border-slate-100 shadow-sm flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                    <input
                        type="text"
                        placeholder={t('employees.search_placeholder')}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full h-14 pl-14 pr-6 bg-slate-50 border-transparent focus:border-brand focus:ring-8 focus:ring-brand/5 border rounded-[20px] outline-none font-bold text-slate-700 transition-all placeholder:text-slate-400"
                    />
                </div>
                <button className="h-14 px-6 flex items-center gap-3 bg-white rounded-[20px] border border-slate-100 text-slate-500 font-black text-xs uppercase tracking-widest hover:text-brand transition-all shadow-sm">
                    <Filter size={18} />
                    {t('employees.filters_btn')}
                </button>
            </div>

            {/* Employee Table */}
            <div className="bg-white rounded-[40px] border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50/50 border-b border-slate-50">
                            <tr>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('employees.table.employee')}</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('employees.table.cin')}</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('employees.table.status')}</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('employees.table.address')}</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">{t('employees.table.actions')}</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {filteredEmployees.length > 0 ? filteredEmployees.map(emp => (
                                <tr key={emp.id} className="hover:bg-slate-50/50 transition-all group">
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-slate-100 to-slate-200 flex items-center justify-center font-black text-slate-400 shadow-inner border border-white">
                                                {emp.name.split(' ').map(n => n[0]).join('')}
                                            </div>
                                            <div>
                                                <p className="font-black text-slate-800 text-sm">{emp.name}</p>
                                                <p className="text-xs text-brand font-bold">{emp.phone}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-2 text-slate-600">
                                            <Fingerprint size={16} className="text-slate-400" />
                                            <span className="font-bold text-sm tracking-widest">{emp.cin}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${emp.status === 'working' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                                            'bg-slate-50 text-slate-500 border border-slate-100'
                                            }`}>
                                            {emp.status === 'working' ? t('employees.status_working') : t('employees.status_left')}
                                        </span>
                                    </td>
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-2 text-slate-500">
                                            <MapPin size={16} className="text-slate-300" />
                                            <span className="text-xs font-bold leading-none">{emp.address}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5 text-right">
                                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                                            <button
                                                onClick={() => handleEditClick(emp)}
                                                className="p-3 text-slate-400 hover:text-brand hover:bg-white rounded-xl transition-all shadow-sm border border-transparent hover:border-slate-100"
                                            >
                                                <Edit2 size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(emp.id)}
                                                className="p-3 text-slate-400 hover:text-red-500 hover:bg-white rounded-xl transition-all shadow-sm border border-transparent hover:border-slate-100"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="5" className="px-8 py-20 text-center">
                                        <div className="flex flex-col items-center gap-4 opacity-30">
                                            <Users size={64} />
                                            <p className="font-black uppercase tracking-widest text-xs">{t('employees.not_found')}</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal: Add Employee */}
            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="bg-white w-full max-w-xl rounded-[40px] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
                        <div className="p-8 border-b border-slate-50 flex justify-between items-center">
                            <h2 className="text-2xl font-black text-slate-800 tracking-tight">{t('employees.add_modal_title')}</h2>
                            <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:text-brand transition-colors"><X size={24} /></button>
                        </div>
                        <form onSubmit={handleAddEmployee} className="p-8 space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <div className="col-span-2 space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">{t('employees.form.name_label')}</label>
                                    <input required type="text" placeholder={t('employees.form.name_placeholder')} value={newEmployee.name} onChange={e => setNewEmployee({ ...newEmployee, name: e.target.value })} className="w-full px-6 py-4 bg-slate-50 border-transparent border focus:border-brand focus:ring-8 focus:ring-brand/5 outline-none font-bold rounded-2xl transition-all shadow-inner" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">{t('employees.form.cin_label')}</label>
                                    <input required type="text" placeholder={t('employees.form.cin_placeholder')} value={newEmployee.cin} onChange={e => setNewEmployee({ ...newEmployee, cin: e.target.value })} className="w-full px-6 py-4 bg-slate-50 border-transparent border focus:border-brand focus:ring-8 focus:ring-brand/5 outline-none font-bold rounded-2xl transition-all shadow-inner" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">{t('employees.form.phone_label')}</label>
                                    <input required type="text" placeholder={t('employees.form.phone_placeholder')} value={newEmployee.phone} onChange={e => setNewEmployee({ ...newEmployee, phone: e.target.value })} className="w-full px-6 py-4 bg-slate-50 border-transparent border focus:border-brand focus:ring-8 focus:ring-brand/5 outline-none font-bold rounded-2xl transition-all shadow-inner" />
                                </div>
                                <div className="col-span-2 space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">{t('employees.form.address_label')}</label>
                                    <input required type="text" placeholder={t('employees.form.address_placeholder')} value={newEmployee.address} onChange={e => setNewEmployee({ ...newEmployee, address: e.target.value })} className="w-full px-6 py-4 bg-slate-50 border-transparent border focus:border-brand focus:ring-8 focus:ring-brand/5 outline-none font-bold rounded-2xl transition-all shadow-inner" />
                                </div>
                            </div>
                            <button type="submit" className="w-full py-5 bg-brand text-white font-black text-sm uppercase tracking-widest rounded-[24px] hover:bg-emerald-600 transition-all shadow-xl shadow-brand/20">
                                {t('employees.save_btn')}
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal: Edit Employee */}
            {isEditModalOpen && editingEmployee && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="bg-white w-full max-w-xl rounded-[40px] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
                        <div className="p-8 border-b border-slate-50 flex justify-between items-center">
                            <h2 className="text-2xl font-black text-slate-800 tracking-tight">{t('employees.edit_modal_title')}</h2>
                            <button onClick={() => setIsEditModalOpen(false)} className="p-2 text-slate-400 hover:text-brand transition-colors"><X size={24} /></button>
                        </div>
                        <form onSubmit={handleUpdateEmployee} className="p-8 space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <div className="col-span-2 space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">{t('employees.form.name_label')}</label>
                                    <input required type="text" placeholder={t('employees.form.name_placeholder')} value={editingEmployee.name} onChange={e => setEditingEmployee({ ...editingEmployee, name: e.target.value })} className="w-full px-6 py-4 bg-slate-50 border-transparent border focus:border-brand focus:ring-8 focus:ring-brand/5 outline-none font-bold rounded-2xl transition-all shadow-inner" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">{t('employees.form.cin_label')}</label>
                                    <input required type="text" placeholder={t('employees.form.cin_placeholder')} value={editingEmployee.cin} onChange={e => setEditingEmployee({ ...editingEmployee, cin: e.target.value })} className="w-full px-6 py-4 bg-slate-50 border-transparent border focus:border-brand focus:ring-8 focus:ring-brand/5 outline-none font-bold rounded-2xl transition-all shadow-inner" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">{t('employees.form.phone_label')}</label>
                                    <input required type="text" placeholder={t('employees.form.phone_placeholder')} value={editingEmployee.phone} onChange={e => setEditingEmployee({ ...editingEmployee, phone: e.target.value })} className="w-full px-6 py-4 bg-slate-50 border-transparent border focus:border-brand focus:ring-8 focus:ring-brand/5 outline-none font-bold rounded-2xl transition-all shadow-inner" />
                                </div>
                                <div className="col-span-2 space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">{t('employees.form.address_label')}</label>
                                    <input required type="text" placeholder={t('employees.form.address_placeholder')} value={editingEmployee.address} onChange={e => setEditingEmployee({ ...editingEmployee, address: e.target.value })} className="w-full px-6 py-4 bg-slate-50 border-transparent border focus:border-brand focus:ring-8 focus:ring-brand/5 outline-none font-bold rounded-2xl transition-all shadow-inner" />
                                </div>
                                <div className="col-span-2 space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">{t('employees.form.status_label')}</label>
                                    <select
                                        value={editingEmployee.status}
                                        onChange={e => setEditingEmployee({ ...editingEmployee, status: e.target.value })}
                                        className="w-full px-6 py-4 bg-slate-50 border-transparent border focus:border-brand focus:ring-8 focus:ring-brand/5 outline-none font-bold rounded-2xl transition-all shadow-inner appearance-none"
                                    >
                                        <option value="working">{t('employees.status_working')}</option>
                                        <option value="left">{t('employees.status_left')}</option>
                                    </select>
                                </div>
                            </div>
                            <button type="submit" className="w-full py-5 bg-emerald-500 text-white font-black text-sm uppercase tracking-widest rounded-[24px] hover:bg-emerald-600 transition-all shadow-xl shadow-emerald-500/20">
                                {t('employees.update_btn')}
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal: Import CSV/Excel */}
            {isImportModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
                    <div className="bg-white w-full max-w-md rounded-[40px] shadow-2xl overflow-hidden p-10 space-y-8 animate-in zoom-in-95">
                        <div className="text-center space-y-4">
                            <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-3xl flex items-center justify-center mx-auto">
                                <FileSpreadsheet size={40} />
                            </div>
                            <h2 className="text-2xl font-black text-slate-800 tracking-tight">Importation par Lot</h2>
                            <p className="text-slate-500 text-sm font-medium">Téléchargez un fichier .csv ou .xlsx contenant la liste de vos employés.</p>
                        </div>

                        <div
                            onClick={() => fileInputRef.current.click()}
                            className="border-2 border-dashed border-slate-100 hover:border-brand/50 hover:bg-brand/5 rounded-[32px] p-10 text-center cursor-pointer transition-all flex flex-col items-center gap-4 group"
                        >
                            <Upload className="text-slate-300 group-hover:text-brand group-hover:scale-110 transition-all" size={32} />
                            <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Choisir un fichier</p>
                            <input type="file" ref={fileInputRef} className="hidden" accept=".csv, .xlsx, .xls" onChange={handleFileUpload} />
                        </div>

                        <div className="flex gap-4">
                            <button onClick={() => setIsImportModalOpen(false)} className="flex-1 py-4 text-slate-400 font-bold text-xs uppercase tracking-widest hover:text-slate-600 transition-colors">Annuler</button>
                            <button className="flex-1 py-4 bg-brand text-white font-black text-xs uppercase tracking-widest rounded-2xl shadow-lg shadow-brand/10">Confirmer</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
