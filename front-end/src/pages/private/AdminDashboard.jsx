import {
    CloudSun, FileDown, TrendingUp, TrendingDown,
    Map, DollarSign, Calendar, MoreHorizontal,
    Users, Leaf, Briefcase, ShieldCheck
} from 'lucide-react';
import {
    PieChart, Pie, Cell, ResponsiveContainer,
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip,
    BarChart, Bar
} from 'recharts';
import { useTranslation } from 'react-i18next';

// ── Mock Data ──────────────────────────────────────────
const revenueData = [
    { name: 'Jan', revenue: 12400 },
    { name: 'Fév', revenue: 9800 },
    { name: 'Mar', revenue: 15600 },
    { name: 'Avr', revenue: 13200 },
    { name: 'Mai', revenue: 18900 },
    { name: 'Jun', revenue: 14300 },
    { name: 'Jul', revenue: 11700 },
    { name: 'Aoû', revenue: 16500 },
    { name: 'Sep', revenue: 21000 },
];

const productionByType = [
    { name: 'Céréales', value: 38, color: '#22c55e' },
    { name: 'Maraîchage', value: 27, color: '#0ea5e9' },
    { name: 'Arboriculture', value: 22, color: '#a855f7' },
    { name: 'Élevage', value: 13, color: '#f59e0b' },
];

const farmersByRegion = [
    { region: 'Béja', farmers: 48 },
    { region: 'Tunis', farmers: 35 },
    { region: 'Sfax', farmers: 29 },
    { region: 'Sousse', farmers: 22 },
    { region: 'Nabeul', farmers: 18 },
];

const recentFarmers = [
    { id: 1, name: 'Ahmed Mansour', region: 'Béja', projects: 3, status: 'Actif', joinDate: '12-Jan-2025' },
    { id: 2, name: 'Sami Ben Ali', region: 'Tunis', projects: 1, status: 'Actif', joinDate: '05-Feb-2025' },
    { id: 3, name: 'Leila Trabelsi', region: 'Sfax', projects: 5, status: 'Inactif', joinDate: '20-Déc-2024' },
    { id: 4, name: 'Yassine Toumi', region: 'Sousse', projects: 2, status: 'Actif', joinDate: '18-Mar-2025' },
];

const harvestSummary = [
    { label: 'Blé', amount: '320 t', color: 'bg-yellow-50', text: 'text-yellow-600' },
    { label: 'Tomates', amount: '150 t', color: 'bg-red-50', text: 'text-red-500' },
    { label: 'Olives', amount: '210 t', color: 'bg-green-50', text: 'text-brand' },
    { label: 'Maïs', amount: '200 t', color: 'bg-orange-50', text: 'text-orange-500' },
];

export default function AdminDashboard() {
    const { t } = useTranslation();

    return (
        <div className="space-y-6">

            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">{t('admin_dashboard.greeting')}</h1>
                    <p className="text-slate-500">{t('admin_dashboard.subtitle')}</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="btn-secondary">
                        <Calendar size={18} />
                        {t('admin_dashboard.this_month')}
                    </button>
                    <button className="btn-primary">
                        {t('admin_dashboard.export')} <FileDown size={18} />
                    </button>
                </div>
            </div>

            {/* ── Row 1: 4 KPI Cards ── */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    {
                        label: t('admin_dashboard.total_farmers'),
                        value: '132',
                        trend: '+8 ce mois',
                        up: true,
                        icon: <Users size={22} />, bg: 'bg-brand/10', fg: 'text-brand'
                    },
                    {
                        label: t('admin_dashboard.active_projects'),
                        value: '87',
                        trend: '+12 ce mois',
                        up: true,
                        icon: <Briefcase size={22} />, bg: 'bg-blue-50', fg: 'text-blue-500'
                    },
                    {
                        label: t('admin_dashboard.total_revenue'),
                        value: '134 200 TND',
                        trend: '+5.08% vs mois préc.',
                        up: true,
                        icon: <DollarSign size={22} />, bg: 'bg-purple-50', fg: 'text-purple-500'
                    },
                    {
                        label: t('admin_dashboard.total_area'),
                        value: '2 840 ha',
                        trend: '-1.3% vs mois préc.',
                        up: false,
                        icon: <Leaf size={22} />, bg: 'bg-amber-50', fg: 'text-amber-500'
                    },
                ].map((kpi, i) => (
                    <div key={i} className="card-widget flex flex-col justify-between relative overflow-hidden">
                        <div className={`absolute right-4 top-4 ${kpi.bg} ${kpi.fg} p-2.5 rounded-xl`}>
                            {kpi.icon}
                        </div>
                        <p className="text-slate-500 font-medium text-sm mb-1">{kpi.label}</p>
                        <div className="text-2xl font-extrabold text-slate-800 tracking-tight mt-1">{kpi.value}</div>
                        <p className={`text-sm font-medium mt-2 flex items-center gap-1 ${kpi.up ? 'text-brand' : 'text-red-500'}`}>
                            {kpi.up ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                            {kpi.trend}
                        </p>
                    </div>
                ))}
            </div>

            {/* ── Row 2: Revenue Chart + Pie ── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Revenue Line Chart */}
                <div className="card-widget col-span-1 lg:col-span-2">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-slate-800">{t('admin_dashboard.revenue_chart')}</h3>
                        <select className="border border-slate-200 rounded-lg px-3 py-1 text-sm bg-slate-50 outline-none">
                            <option>2025</option>
                            <option>2024</option>
                        </select>
                    </div>
                    <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} />
                                <RechartsTooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    cursor={{ stroke: '#22c55e', strokeWidth: 1, strokeDasharray: '4 4' }}
                                    formatter={(v) => [`${v.toLocaleString()} TND`, 'Revenu']}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="revenue"
                                    stroke="#22c55e"
                                    strokeWidth={3}
                                    dot={{ r: 4, fill: '#fff', stroke: '#22c55e', strokeWidth: 2 }}
                                    activeDot={{ r: 6, fill: '#22c55e', stroke: '#fff', strokeWidth: 2 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Production Type Pie */}
                <div className="card-widget col-span-1 flex flex-col items-center">
                    <div className="w-full flex justify-between items-center mb-2">
                        <h3 className="font-bold text-slate-800">{t('admin_dashboard.production_type')}</h3>
                        <button className="text-xs border border-slate-200 px-3 py-1 rounded-lg text-slate-600 bg-slate-50">
                            {t('admin_dashboard.yearly')}
                        </button>
                    </div>
                    <div className="h-40 w-full relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={productionByType}
                                    cx="50%" cy="100%"
                                    startAngle={180} endAngle={0}
                                    innerRadius={70} outerRadius={100}
                                    paddingAngle={2} dataKey="value" stroke="none"
                                >
                                    {productionByType.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-center">
                            <h4 className="text-xl font-bold text-slate-800">1 840 t</h4>
                            <p className="text-xs text-slate-500">{t('admin_dashboard.total_production')}</p>
                        </div>
                    </div>
                    <div className="flex flex-wrap justify-center gap-3 mt-6 text-xs text-slate-600 font-medium w-full border-t border-slate-100 pt-4">
                        {productionByType.map(item => (
                            <div key={item.name} className="flex items-center gap-1.5">
                                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></span>
                                {item.name}: {item.value}%
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── Row 3: Farmers by Region (Bar) + Harvest Summary ── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Bar Chart by Region */}
                <div className="card-widget col-span-1 lg:col-span-2">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-slate-800">{t('admin_dashboard.farmers_by_region')}</h3>
                        <div className="flex items-center gap-1.5 text-xs bg-brand/10 text-brand font-bold px-3 py-1 rounded-full">
                            <Map size={12} /> Tunisie
                        </div>
                    </div>
                    <div className="h-56 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={farmersByRegion} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                                <XAxis dataKey="region" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} />
                                <RechartsTooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    formatter={(v) => [v, 'Agriculteurs']}
                                />
                                <Bar dataKey="farmers" fill="#22c55e" radius={[6, 6, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Harvest Summary */}
                <div className="card-widget col-span-1">
                    <h3 className="font-bold text-slate-800 text-lg mb-6">{t('admin_dashboard.harvest_summary')}</h3>
                    <ul className="space-y-4">
                        {harvestSummary.map((item, i) => (
                            <li key={i} className={`flex justify-between items-center pb-4 ${i < harvestSummary.length - 1 ? 'border-b border-slate-100' : ''}`}>
                                <div className="flex items-center gap-3">
                                    <div className={`${item.color} ${item.text} p-2 rounded-xl`}>
                                        <Leaf size={18} />
                                    </div>
                                    <span className="font-medium text-slate-800">{item.label}</span>
                                </div>
                                <span className="font-semibold text-slate-700">{item.amount}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* ── Row 4: Recent Farmers Table ── */}
            <div className="card-widget">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-slate-800 text-lg">{t('admin_dashboard.recent_farmers')}</h3>
                    <div className="flex gap-3">
                        <button className="btn-primary py-1.5 px-4 text-sm">
                            {t('admin_dashboard.add_farmer')} +
                        </button>
                        <button className="border border-slate-200 rounded-xl px-4 text-sm font-medium hover:bg-slate-50">
                            {t('admin_dashboard.view_all')} &gt;
                        </button>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-slate-600">
                        <thead>
                            <tr className="border-b border-slate-100 text-slate-400 font-medium">
                                <th className="pb-3 px-2">{t('admin_dashboard.table.name')}</th>
                                <th className="pb-3 px-2">{t('admin_dashboard.table.region')}</th>
                                <th className="pb-3 px-2">{t('admin_dashboard.table.projects')}</th>
                                <th className="pb-3 px-2">{t('admin_dashboard.table.join_date')}</th>
                                <th className="pb-3 px-2">{t('admin_dashboard.table.status')}</th>
                                <th className="pb-3 px-2 text-right">{t('admin_dashboard.table.action')}</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {recentFarmers.map(farmer => (
                                <tr key={farmer.id} className="hover:bg-slate-50/50 transition-colors">
                                    <td className="py-4 px-2">
                                        <div className="flex items-center gap-2">
                                            <div className="w-8 h-8 rounded-full bg-brand/10 text-brand flex items-center justify-center font-black text-xs">
                                                {farmer.name.charAt(0)}
                                            </div>
                                            <span className="font-medium text-slate-800">{farmer.name}</span>
                                        </div>
                                    </td>
                                    <td className="py-4 px-2 flex items-center gap-1">
                                        <Map size={12} className="text-slate-400" /> {farmer.region}
                                    </td>
                                    <td className="py-4 px-2">
                                        <span className="bg-brand/10 text-brand font-bold text-xs px-2.5 py-0.5 rounded-full">{farmer.projects} proj.</span>
                                    </td>
                                    <td className="py-4 px-2 text-slate-500">{farmer.joinDate}</td>
                                    <td className="py-4 px-2">
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 w-fit ${farmer.status === 'Actif' ? 'bg-brand/10 text-brand' : 'bg-slate-100 text-slate-500'}`}>
                                            <ShieldCheck size={11} />
                                            {farmer.status}
                                        </span>
                                    </td>
                                    <td className="py-4 px-2 text-right text-slate-400 hover:text-slate-600 cursor-pointer">
                                        <MoreHorizontal size={18} className="ml-auto" />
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
