import React from 'react';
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
        <div className="space-y-0 -m-6 sm:-m-10">
            {/* Dark Header */}
            <div className="bg-slate-900 px-6 sm:px-10 pt-6 pb-0">
                <div className="flex items-center gap-4 mb-6">
                    <button
                        onClick={() => navigate('/dashboard/projects')}
                        className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-colors"
                    >
                        <ArrowLeft size={20} />
                    </button>
                    <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-emerald-500/20 text-emerald-400 rounded-xl">
                            <Leaf size={20} />
                        </div>
                        <div>
                            <h1 className="text-xl font-black text-white tracking-tight">
                                {t('project_dashboard.title')}
                            </h1>
                            <p className="text-sm text-slate-400 font-medium">{t('project_dashboard.subtitle')}</p>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex gap-1 overflow-x-auto scrollbar-hide -mb-px">
                    {tabs.map(tab => (
                        <Link
                            key={tab.key}
                            to={basePath + tab.path}
                            className={`flex items-center gap-2 px-5 py-3.5 rounded-t-2xl text-xs font-black uppercase tracking-wider whitespace-nowrap transition-all ${isActive(tab.path)
                                    ? 'bg-slate-800 text-emerald-400 border-b-2 border-emerald-400'
                                    : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800/50'
                                }`}
                        >
                            <tab.icon size={16} />
                            {tab.label}
                        </Link>
                    ))}
                </div>
            </div>

            {/* Content */}
            <div className="bg-slate-900 min-h-[calc(100vh-16rem)]">
                <div className="p-6 sm:p-10">
                    <Outlet />
                </div>
            </div>
        </div>
    );
}
