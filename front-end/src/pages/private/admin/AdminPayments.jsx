import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search,
    Filter,
    Edit2,
    Trash2,
    CheckCircle2,
    Clock,
    AlertCircle,
    User,
    X,
    Check
} from 'lucide-react';

const initialTransactions = [
    { id: 'TRX-9842', farmer: 'Ahmed Mansour', date: '2024-03-12', amount: '450.00', status: 'success', method: 'Virement Bancaire' },
    { id: 'TRX-9841', farmer: 'Sami Ben Ali', date: '2024-03-01', amount: '120.00', status: 'success', method: 'Espèces' },
    { id: 'TRX-9840', farmer: 'Leila Trabelsi', date: '2024-02-15', amount: '300.00', status: 'pending', method: 'Chèque' },
    { id: 'TRX-9839', farmer: 'Ahmed Mansour', date: '2024-02-01', amount: '75.50', status: 'failed', method: 'Virement Bancaire' },
];

export default function AdminPayments() {
    const { t } = useTranslation();
    const [transactions, setTransactions] = useState(initialTransactions);
    const [searchTerm, setSearchTerm] = useState('');
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [editingTx, setEditingTx] = useState(null);

    const handleDelete = (id) => {
        if (window.confirm("Supprimer cette transaction ?")) {
            setTransactions(transactions.filter(tx => tx.id !== id));
        }
    };

    const handleEdit = (tx) => {
        setEditingTx({ ...tx });
        setIsEditModalOpen(true);
    };

    const handleUpdate = (e) => {
        e.preventDefault();
        setTransactions(transactions.map(tx => tx.id === editingTx.id ? editingTx : tx));
        setIsEditModalOpen(false);
    };

    const getStatusStyles = (status) => {
        switch (status) {
            case 'success': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
            case 'pending': return 'bg-amber-50 text-amber-600 border-amber-100';
            case 'failed': return 'bg-red-50 text-red-600 border-red-100';
            default: return 'bg-slate-50 text-slate-500 border-slate-100';
        }
    };

    const filtered = transactions.filter(tx =>
        tx.farmer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tx.id.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-black text-slate-800 tracking-tight">Transactions Plateforme</h1>
                    <p className="text-slate-500 font-medium text-sm">Consultez et gérez les paiements reçus des agriculteurs.</p>
                </div>
            </div>

            <div className="bg-white p-4 rounded-[28px] border border-slate-100 shadow-sm flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Rechercher par agriculteur ou ID..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full h-12 pl-12 pr-4 bg-slate-50 border-transparent focus:border-brand focus:ring-8 focus:ring-brand/5 border rounded-2xl outline-none font-bold text-slate-700 transition-all shadow-inner"
                    />
                </div>
                <button className="h-12 px-6 flex items-center gap-2 bg-white rounded-2xl border border-slate-100 text-slate-500 font-bold text-sm hover:text-brand transition-all shadow-sm">
                    <Filter size={18} /> Filtres
                </button>
            </div>

            <div className="bg-white rounded-[32px] border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50/50 border-b border-slate-50">
                            <tr>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">ID & Date</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Agriculteur</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Montant</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Méthode</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Statut</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50 text-sm">
                            {filtered.map((tx) => (
                                <tr key={tx.id} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-8 py-5">
                                        <div className="flex flex-col">
                                            <span className="font-mono text-xs font-bold text-brand">#{tx.id}</span>
                                            <span className="text-[10px] text-slate-400 font-bold">{tx.date}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-2 text-slate-700 font-bold">
                                            <User size={14} className="text-slate-400" />
                                            {tx.farmer}
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <div className="font-black text-slate-800">{tx.amount} <span className="text-[10px] text-slate-400 uppercase">DT</span></div>
                                    </td>
                                    <td className="px-8 py-5 text-xs font-bold text-slate-500">{tx.method}</td>
                                    <td className="px-8 py-5">
                                        <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border ${getStatusStyles(tx.status)}`}>
                                            {tx.status === 'success' && <CheckCircle2 size={12} />}
                                            {tx.status === 'pending' && <Clock size={12} />}
                                            {tx.status === 'failed' && <AlertCircle size={12} />}
                                            {t(`payments.status.${tx.status}`)}
                                        </span>
                                    </td>
                                    <td className="px-8 py-5 text-right">
                                        <div className="flex justify-end gap-2">
                                            <button onClick={() => handleEdit(tx)} className="p-2 text-slate-400 hover:text-brand hover:bg-white rounded-xl transition-all shadow-sm border border-transparent hover:border-slate-100">
                                                <Edit2 size={16} />
                                            </button>
                                            <button onClick={() => handleDelete(tx.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-white rounded-xl transition-all shadow-sm border border-transparent hover:border-slate-100">
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <AnimatePresence>
                {isEditModalOpen && editingTx && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-white w-full max-w-lg rounded-[40px] shadow-2xl overflow-hidden"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="p-8 border-b border-slate-50 flex justify-between items-center">
                                <h2 className="text-2xl font-black text-slate-800 tracking-tight">Modifier Transaction</h2>
                                <button onClick={() => setIsEditModalOpen(false)} className="p-2 text-slate-400 hover:text-brand transition-colors"><X size={24} /></button>
                            </div>
                            <form onSubmit={handleUpdate} className="p-8 space-y-6">
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Montant (DT)</label>
                                        <input
                                            type="number"
                                            value={editingTx.amount}
                                            onChange={e => setEditingTx({ ...editingTx, amount: e.target.value })}
                                            className="w-full px-6 py-4 bg-slate-50 border-transparent border focus:border-brand focus:ring-8 focus:ring-brand/5 outline-none font-bold rounded-2xl transition-all shadow-inner"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Statut</label>
                                        <select
                                            value={editingTx.status}
                                            onChange={e => setEditingTx({ ...editingTx, status: e.target.value })}
                                            className="w-full px-6 py-4 bg-slate-50 border-transparent border focus:border-brand focus:ring-8 focus:ring-brand/5 outline-none font-bold rounded-2xl transition-all shadow-inner appearance-none"
                                        >
                                            <option value="success">{t('payments.status.success')}</option>
                                            <option value="pending">{t('payments.status.pending')}</option>
                                            <option value="failed">{t('payments.status.failed')}</option>
                                        </select>
                                    </div>
                                </div>
                                <button type="submit" className="w-full py-5 bg-brand text-white font-black text-sm uppercase tracking-widest rounded-[24px] hover:bg-emerald-600 transition-all shadow-xl shadow-brand/20 flex items-center justify-center gap-2">
                                    <Check size={20} />
                                    Enregistrer
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
