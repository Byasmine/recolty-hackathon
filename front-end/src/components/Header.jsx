import { Link, useLocation } from 'react-router-dom';
import { Leaf } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';

export default function Header() {
    const { t } = useTranslation();
    const location = useLocation();
    const isActive = (path) => location.pathname === path ? 'text-brand font-semibold' : 'text-slate-600 font-medium hover:text-brand';

    return (
        <header className="bg-white border-b border-slate-100 sticky top-0 z-50 shadow-sm w-full">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="bg-brand text-white p-2 rounded-xl shadow-brand/20 shadow-lg group-hover:scale-105 transition-transform">
                        <Leaf size={24} />
                    </div>
                    <span className="text-2xl font-bold text-slate-800">Recolty</span>
                </Link>
                <nav className="hidden md:flex gap-8 items-center">
                    <Link to="/" className={`${isActive('/')} transition-colors`}>{t('common.home')}</Link>
                    <Link to="/about" className={`${isActive('/about')} transition-colors`}>{t('common.about')}</Link>
                    <Link to="/contact" className={`${isActive('/contact')} transition-colors`}>{t('common.contact')}</Link>
                </nav>
                <div className="flex items-center gap-4">
                    <LanguageSwitcher />
                    <Link to="/login" className="hidden sm:block text-slate-700 font-medium hover:text-brand transition-colors">{t('common.login')}</Link>
                    <Link to="/register" className="btn-primary">{t('common.register')}</Link>
                </div>
            </div>
        </header>
    );
}
