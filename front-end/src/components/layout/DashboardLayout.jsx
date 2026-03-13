import { Outlet, Link, useLocation } from 'react-router-dom';
import FloatingChat from '../FloatingChat';
import {
    Leaf, LayoutDashboard, CloudRain, Droplets, Sun,
    Settings, LogOut, Users, User, Bell, ChevronDown, Wrench, Briefcase, MessageSquare, Newspaper, CreditCard
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '../LanguageSwitcher';

export default function DashboardLayout() {
    const { t } = useTranslation();
    const location = useLocation();

    // Re-read role on every render for demo reactivity
    const userRole = localStorage.getItem('userRole') || 'farmer';

    const adminNavigation = [
        { name: t('admin_dashboard.menu.dashboard'), icon: LayoutDashboard, href: '/dashboard/admin' },
        { name: t('admin_dashboard.menu.farmers'), icon: Leaf, href: '/dashboard/admin/farmers' },
        { name: t('admin_dashboard.menu.projects'), icon: Briefcase, href: '/dashboard/admin/projects' },
        { name: t('admin_dashboard.menu.team'), icon: Users, href: '/dashboard/admin/team' },
        { name: t('admin_dashboard.menu.news'), icon: Newspaper, href: '/dashboard/news' },
        { name: t('admin_dashboard.menu.payments'), icon: CreditCard, href: '/dashboard/admin/payments' },
    ];

    const farmerNavigation = [
        { name: t('common.dashboard'), icon: LayoutDashboard, href: '/dashboard/farmer' },
        { name: t('common.projects'), icon: Briefcase, href: '/dashboard/projects' },
        { name: t('common.messages'), icon: MessageSquare, href: '/dashboard/messages' },
        { name: t('common.employees'), icon: Users, href: '/dashboard/employees' },
        { name: t('common.news'), icon: Newspaper, href: '/dashboard/news' },
        { name: t('payments.title'), icon: CreditCard, href: '/dashboard/payments' },
        { name: t('common.weather'), icon: CloudRain, href: '/dashboard/weather' },
    ];

    const navigation = userRole === 'farmer' ? farmerNavigation : adminNavigation;

    const bottomNav = [
        { name: 'Support Technique', icon: Bell, href: '#' },
        { name: t('common.account'), icon: User, href: '/dashboard/account' },
    ];

    return (
        <div className="flex h-screen bg-slate-50 overflow-hidden">
            {/* Sidebar - desktop only for now */}
            <aside className="w-72 bg-white border-r border-slate-100 hidden md:flex flex-col flex-shrink-0 relative z-20 shadow-sm transition-all duration-300">
                <div className="h-20 flex items-center px-8 border-b border-slate-50">
                    <Link to="/" className="flex items-center gap-3">
                        <div className="bg-brand text-white p-2.5 rounded-2xl shadow-brand/20 shadow-xl">
                            <Leaf size={24} />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xl font-black text-slate-800 tracking-tight leading-none">Recolty</span>
                            <span className="text-[10px] font-black text-brand uppercase tracking-widest mt-1">Platform</span>
                        </div>
                    </Link>
                </div>

                <nav className="flex-1 overflow-y-auto py-8 px-6 space-y-2 scrollbar-hide">
                    <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-4 px-2">Menu Principal</p>
                    {navigation.map((item) => {
                        const isActive = location.pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                to={item.href}
                                className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl font-bold text-sm transition-all duration-200 ${isActive
                                    ? 'bg-brand text-white shadow-lg shadow-brand/20 translate-x-1'
                                    : 'text-slate-500 hover:text-brand hover:bg-slate-50'
                                    }`}
                            >
                                <item.icon size={20} className={isActive ? 'text-white' : 'text-slate-400 group-hover:text-brand'} />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-6 border-t border-slate-50 space-y-2">
                    {bottomNav.map((item) => (
                        <Link key={item.name} to={item.href} className="flex items-center gap-4 px-4 py-3 rounded-2xl text-slate-500 font-bold text-sm hover:text-brand hover:bg-slate-50 transition-all">
                            <item.icon size={20} className="text-slate-400" />
                            {item.name}
                        </Link>
                    ))}
                    <Link
                        to="/login"
                        onClick={() => localStorage.removeItem('userRole')}
                        className="flex items-center gap-4 px-4 py-3 rounded-2xl text-red-500 font-bold text-sm hover:bg-red-50 transition-all mt-4"
                    >
                        <LogOut size={20} />
                        {t('common.logout')}
                    </Link>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
                {/* Top Header */}
                <header className="h-20 bg-white border-b border-slate-100 flex items-center justify-between px-6 sm:px-10 z-10 sticky top-0 shadow-sm">
                    <div className="flex-1 max-w-lg relative hidden sm:block">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <svg className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                        <input type="text" className="block w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-brand focus:ring-1 focus:ring-brand outline-none" placeholder={t('common.search')} />
                    </div>

                    <div className="flex items-center gap-6 ml-auto">
                        <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors bg-slate-50 rounded-full border border-slate-100">
                            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></span>
                            <Bell size={20} />
                        </button>

                        <LanguageSwitcher />

                        <div className="flex items-center gap-3 cursor-pointer border-l border-slate-100 pl-6 rtl:border-l-0 rtl:border-r rtl:pl-0 rtl:pr-6">
                            <img className="h-10 w-10 rounded-full object-cover border border-slate-200" src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Avatar User" />
                            <div className="hidden md:block text-sm">
                                <p className="font-semibold text-slate-800">Albert Flores</p>
                                <p className="text-slate-500 text-xs text-right">albert45@mail.com</p>
                            </div>
                            <ChevronDown size={16} className="text-slate-400 hidden md:block" />
                        </div>
                    </div>
                </header>

                {/* Scalable Dashboard Content */}
                <main className="flex-1 overflow-y-auto bg-slate-50/50 p-6 sm:p-10 scroll-smooth">
                    <div className="max-w-7xl mx-auto space-y-6 pb-20">
                        <Outlet />
                    </div>
                </main>
            </div>

            {/* Assistant IA flottant — visible sur toutes les pages privées */}
            <FloatingChat />
        </div>
    );
}
