import { Outlet, Link, useLocation } from 'react-router-dom';
import { Leaf } from 'lucide-react';

export default function PublicLayout() {
    const location = useLocation();
    const isActive = (path) => location.pathname === path ? 'text-brand font-semibold' : 'text-slate-600 font-medium hover:text-brand';

    return (
        <div className="min-h-screen flex flex-col">
            <header className="bg-white border-b border-slate-100 sticky top-0 z-50 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="bg-brand text-white p-2 rounded-xl shadow-brand/20 shadow-lg group-hover:scale-105 transition-transform">
                            <Leaf size={24} />
                        </div>
                        <span className="text-2xl font-bold text-slate-800">Recolty</span>
                    </Link>
                    <nav className="hidden md:flex gap-8 items-center">
                        <Link to="/" className={`${isActive('/')} transition-colors`}>Accueil</Link>
                        <Link to="/about" className={`${isActive('/about')} transition-colors`}>À propos</Link>
                        <Link to="/contact" className={`${isActive('/contact')} transition-colors`}>Contact</Link>
                    </nav>
                    <div className="flex items-center gap-4">
                        <Link to="/login" className="hidden sm:block text-slate-700 font-medium hover:text-brand transition-colors">Connexion</Link>
                        <Link to="/register" className="btn-primary">S'inscrire</Link>
                    </div>
                </div>
            </header>
            <main className="flex-grow">
                <Outlet />
            </main>
            <footer className="bg-white border-t border-slate-100 py-12 mt-auto">
                <div className="max-w-7xl mx-auto px-4 text-center text-slate-500">
                    <div className="flex justify-center items-center gap-2 mb-4">
                        <Leaf size={20} className="text-brand" />
                        <span className="font-semibold text-slate-700">Recolty</span>
                    </div>
                    <p>© {new Date().getFullYear()} Recolty. Plateforme Agricole Intelligente.</p>
                </div>
            </footer>
        </div>
    );
}
