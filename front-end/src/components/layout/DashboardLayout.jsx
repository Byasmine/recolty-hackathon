import { Outlet, Link, useLocation } from 'react-router-dom';
import {
    Leaf, LayoutDashboard, CloudRain, Droplets, Sun,
    Settings, LogOut, Users, User, Bell, ChevronDown, Wrench
} from 'lucide-react';

export default function DashboardLayout() {
    const location = useLocation();

    const navigation = [
        { name: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
        { name: 'Crop Management', icon: Leaf, href: '#' },
        { name: 'Soil & Water', icon: Droplets, href: '#' },
        { name: 'Weather', icon: CloudRain, href: '#' },
        { name: 'Equipment', icon: Wrench, href: '#' },
        { name: 'Task Management', icon: Settings, href: '#' },
        { name: 'Labor Management', icon: Users, href: '#' },
    ];

    const bottomNav = [
        { name: 'Settings', icon: Settings, href: '#' },
        { name: 'My Account', icon: User, href: '#' },
    ];

    return (
        <div className="flex h-screen bg-slate-50 overflow-hidden">
            {/* Sidebar - desktop only for now */}
            <aside className="w-64 bg-white border-r border-slate-100 hidden md:flex flex-col flex-shrink-0 relative z-20 shadow-sm">
                <div className="h-20 flex items-center px-6 border-b border-transparent">
                    <Link to="/" className="flex items-center gap-2">
                        <div className="bg-brand text-white p-2 rounded-xl shadow-brand/20 shadow-lg">
                            <Leaf size={24} />
                        </div>
                        <span className="text-xl font-bold text-slate-800">Recolty</span>
                    </Link>
                </div>

                <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1 scrollbar-hide">
                    {navigation.map((item) => {
                        const isActive = location.pathname === item.href;
                        return (
                            <Link key={item.name} to={item.href} className={`nav-item ${isActive ? 'active border-l-4 border-brand rounded-l-none' : ''}`}>
                                <item.icon size={20} className={isActive ? 'text-brand' : 'text-slate-400'} />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-slate-100 space-y-1">
                    {bottomNav.map((item) => (
                        <Link key={item.name} to={item.href} className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 font-medium hover:text-brand hover:bg-brand-light/50 transition-colors">
                            <item.icon size={20} className="text-slate-400" />
                            {item.name}
                        </Link>
                    ))}
                    <Link to="/login" className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 font-medium hover:bg-red-50 transition-colors mt-6">
                        <LogOut size={20} />
                        Log Out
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
                        <input type="text" className="block w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-brand focus:ring-1 focus:ring-brand outline-none" placeholder="Search something here..." />
                    </div>

                    <div className="flex items-center gap-6 ml-auto">
                        <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors bg-slate-50 rounded-full border border-slate-100">
                            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></span>
                            <Bell size={20} />
                        </button>
                        <div className="flex items-center gap-3 cursor-pointer">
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
        </div>
    );
}
