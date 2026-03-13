import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
    CreditCard,
    History,
    Plus,
    CheckCircle2,
    Clock,
    AlertCircle,
    ArrowUpRight,
    DollarSign,
    ShieldCheck
} from 'lucide-react';

export default function Payments() {
    const { t } = useTranslation();

    // Mock History Data
    const [history] = useState([
        { id: 'TRX-9842', date: '2024-03-12', amount: '450.00', status: 'success', method: 'Visa •••• 4242' },
        { id: 'TRX-9841', date: '2024-03-01', amount: '120.00', status: 'success', method: 'MasterCard •••• 5555' },
        { id: 'TRX-9840', date: '2024-02-15', amount: '300.00', status: 'pending', method: 'Bank Transfer' },
        { id: 'TRX-9839', date: '2024-02-01', amount: '75.50', status: 'failed', method: 'Visa •••• 4242' },
    ]);

    const [form, setForm] = useState({
        amount: '',
        cardNumber: '',
        expiry: '',
        cvv: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Payment processing logic would go here.');
    };

    const getStatusStyles = (status) => {
        switch (status) {
            case 'success':
                return 'bg-emerald-50 text-emerald-600 border-emerald-100';
            case 'pending':
                return 'bg-amber-50 text-amber-600 border-amber-100';
            case 'failed':
                return 'bg-red-50 text-red-600 border-red-100';
            default:
                return 'bg-slate-50 text-slate-500 border-slate-100';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'success': return <CheckCircle2 size={14} />;
            case 'pending': return <Clock size={14} />;
            case 'failed': return <AlertCircle size={14} />;
            default: return null;
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
        >
            {/* Header */}
            <div>
                <h1 className="text-3xl font-black text-slate-800 tracking-tight">{t('payments.title')}</h1>
                <p className="text-slate-500 font-medium mt-2">{t('payments.subtitle')}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Payment Form Section */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="card-widget overflow-hidden relative">
                        <div className="absolute top-0 right-0 p-8 opacity-5">
                            <CreditCard size={120} />
                        </div>

                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2.5 bg-brand/10 text-brand rounded-xl">
                                <Plus size={20} />
                            </div>
                            <h2 className="text-lg font-black text-slate-800">{t('payments.new_payment')}</h2>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">{t('payments.amount')}</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                                        <DollarSign size={18} />
                                    </div>
                                    <input
                                        required
                                        type="number"
                                        placeholder="0.00"
                                        value={form.amount}
                                        onChange={e => setForm({ ...form, amount: e.target.value })}
                                        className="w-full pl-10 pr-6 py-4 bg-slate-50 border-transparent border focus:border-brand focus:ring-8 focus:ring-brand/5 outline-none font-bold rounded-2xl transition-all shadow-inner"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">{t('payments.card_number')}</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                                        <CreditCard size={18} />
                                    </div>
                                    <input
                                        required
                                        type="text"
                                        placeholder="•••• •••• •••• ••••"
                                        value={form.cardNumber}
                                        onChange={e => setForm({ ...form, cardNumber: e.target.value })}
                                        className="w-full pl-10 pr-6 py-4 bg-slate-50 border-transparent border focus:border-brand focus:ring-8 focus:ring-brand/5 outline-none font-bold rounded-2xl transition-all shadow-inner"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">{t('payments.expiry')}</label>
                                    <input
                                        required
                                        type="text"
                                        placeholder="MM/YY"
                                        value={form.expiry}
                                        onChange={e => setForm({ ...form, expiry: e.target.value })}
                                        className="w-full px-6 py-4 bg-slate-50 border-transparent border focus:border-brand focus:ring-8 focus:ring-brand/5 outline-none font-bold rounded-2xl transition-all shadow-inner text-center"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">{t('payments.cvv')}</label>
                                    <input
                                        required
                                        type="password"
                                        placeholder="•••"
                                        value={form.cvv}
                                        onChange={e => setForm({ ...form, cvv: e.target.value })}
                                        className="w-full px-6 py-4 bg-slate-50 border-transparent border focus:border-brand focus:ring-8 focus:ring-brand/5 outline-none font-bold rounded-2xl transition-all shadow-inner text-center"
                                    />
                                </div>
                            </div>

                            <button type="submit" className="w-full mt-4 py-5 bg-brand text-white font-black text-sm uppercase tracking-widest rounded-2xl hover:bg-emerald-600 transition-all shadow-xl shadow-brand/20 flex items-center justify-center gap-2">
                                <ShieldCheck size={20} />
                                {t('payments.pay_now')}
                            </button>
                        </form>
                    </div>

                    {/* Security Info */}
                    <div className="bg-slate-800 text-white p-6 rounded-3xl shadow-xl space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-white/10 rounded-lg">
                                <ShieldCheck size={18} className="text-brand" />
                            </div>
                            <span className="font-bold text-sm tracking-tight text-white/90">Paiement 100% Sécurisé</span>
                        </div>
                        <p className="text-xs text-white/50 leading-relaxed font-medium">
                            Vos données bancaires sont cryptées et nous ne stockons aucun numéro de carte complet sur nos serveurs.
                        </p>
                    </div>
                </div>

                {/* History Section */}
                <div className="lg:col-span-2">
                    <div className="card-widget h-full">
                        <div className="flex justify-between items-center mb-8">
                            <div className="flex items-center gap-3">
                                <div className="p-2.5 bg-slate-100 text-slate-600 rounded-xl">
                                    <History size={20} />
                                </div>
                                <h2 className="text-lg font-black text-slate-800">{t('payments.history')}</h2>
                            </div>
                            <button className="text-xs font-bold text-brand hover:underline flex items-center gap-1 bg-brand/5 px-4 py-2 rounded-xl transition-colors">
                                Exporter PDF <ArrowUpRight size={14} />
                            </button>
                        </div>

                        <div className="overflow-x-auto -mx-8">
                            <table className="w-full text-left border-separate border-spacing-y-0">
                                <thead className="bg-slate-50/50">
                                    <tr>
                                        <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('payments.table.id')}</th>
                                        <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('payments.table.date')}</th>
                                        <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('payments.table.amount')}</th>
                                        <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('payments.table.status')}</th>
                                        <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('payments.table.method')}</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {history.map((item) => (
                                        <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                                            <td className="px-8 py-5">
                                                <span className="font-mono text-xs font-bold text-slate-400">#{item.id}</span>
                                            </td>
                                            <td className="px-8 py-5">
                                                <div className="font-bold text-slate-600 text-sm">{item.date}</div>
                                            </td>
                                            <td className="px-8 py-5">
                                                <div className="font-black text-slate-800">{item.amount} <span className="text-[10px] text-slate-400">DT</span></div>
                                            </td>
                                            <td className="px-8 py-5">
                                                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border ${getStatusStyles(item.status)}`}>
                                                    {getStatusIcon(item.status)}
                                                    {t(`payments.status.${item.status}`)}
                                                </span>
                                            </td>
                                            <td className="px-8 py-5">
                                                <div className="text-xs font-bold text-slate-500 group-hover:text-slate-700 transition-colors">{item.method}</div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {history.length === 0 && (
                            <div className="py-20 text-center flex flex-col items-center gap-4">
                                <div className="p-4 bg-slate-50 rounded-full text-slate-300">
                                    <History size={40} />
                                </div>
                                <p className="text-slate-400 font-bold">Aucune transaction trouvée</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
