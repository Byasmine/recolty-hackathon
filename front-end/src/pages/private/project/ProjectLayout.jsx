import React, { useState } from 'react';
import { Outlet, Link, useLocation, useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
    LayoutDashboard, Package, Users, DollarSign, PlusCircle, ClipboardCheck, ArrowLeft, Leaf
} from 'lucide-react';

export default function ProjectLayout() {
    const { t } = useTranslation();
    const { projectId } = useParams();
    const location = useLocation();
    const navigate = useNavigate();

    // ── Shared project data — passed to all sub-pages via Outlet context ──
    const [production, setProduction] = useState([]);
    const [employees, setEmployees] = useState([]);
    const [transactions, setTransactions] = useState([]);
    const [extra, setExtra] = useState([]);
    const [monitoring, setMonitoring] = useState([]);

    const tabs = [
        { key: 'dashboard', label: t('project_dashboard.tabs.dashboard'), icon: LayoutDashboard, path: '' },
        { key: 'production', label: t('project_dashboard.tabs.production'), icon: Package, path: '/production' },
        { key: 'employees', label: t('project_dashboard.tabs.employees'), icon: Users, path: '/employees' },
        { key: 'transactions', label: t('project_dashboard.tabs.transactions'), icon: DollarSign, path: '/transactions' },
        { key: 'extra', label: t('project_dashboard.tabs.extra'), icon: PlusCircle, path: '/extra' },
        { key: 'monitoring', label: t('project_dashboard.tabs.monitoring'), icon: ClipboardCheck, path: '/monitoring' },
    ];

    const basePath = `/dashboard/projects/${projectId}`;

    const isActive = (tabPath) => {
        const fullPath = basePath + tabPath;
        if (tabPath === '') return location.pathname === basePath || location.pathname === basePath + '/';
        return location.pathname.startsWith(fullPath);
    };

    return (
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl border border-slate-200 shadow-2xl shadow-brand/5 p-6 sm:p-8 space-y-6 border-l-4 border-l-brand">
            {/* Header */}
            <div className="flex items-center gap-4">
                <button
                    onClick={() => navigate('/dashboard/projects')}
                    className="p-2.5 bg-white border border-slate-100 hover:bg-slate-50 text-slate-500 rounded-2xl transition-colors shadow-sm"
                >
                    <ArrowLeft size={20} />
                </button>
                <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-brand/10 text-brand rounded-2xl">
                        <Leaf size={22} />
                    </div>
                    <div>
                        <h1 className="text-xl font-black text-slate-800 tracking-tight">
                            {t('project_dashboard.title')}
                        </h1>
                        <p className="text-sm text-slate-500 font-medium">{t('project_dashboard.subtitle')}</p>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-2xl border border-slate-100 p-1.5 shadow-sm flex gap-1 overflow-x-auto scrollbar-hide">
                {tabs.map(tab => (
                    <Link
                        key={tab.key}
                        to={basePath + tab.path}
                        className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider whitespace-nowrap transition-all ${isActive(tab.path)
                            ? 'bg-brand text-white shadow-lg shadow-brand/20'
                            : 'text-slate-500 hover:text-brand hover:bg-slate-50'
                            }`}
                    >
                        <tab.icon size={16} />
                        {tab.label}
                    </Link>
                ))}
            </div>

            {/* Content */}
            <Outlet context={{ production, setProduction, employees, setEmployees, transactions, setTransactions, extra, setExtra, monitoring, setMonitoring }} />
        </div>
    );
}
