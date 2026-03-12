import { Link, useNavigate } from 'react-router-dom';
import { Leaf, User, Lock } from 'lucide-react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import PageBanner from '../../components/common/PageBanner';

export default function Login() {
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        // Logic for auth mock
        navigate('/dashboard');
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Header />
            <PageBanner
                title="Connexion"
                description="Accédez à votre espace professionnel"
            />

            <div className="flex-grow flex flex-col justify-center py-12 sm:px-6 lg:px-8">
                <div className="sm:mx-auto sm:w-full sm:max-w-md text-center mb-8 px-4">
                    <p className="mt-2 text-sm text-slate-600">
                        Vous n'avez pas de compte ?{' '}
                        <Link to="/register" className="font-medium text-brand hover:text-brand-dark">
                            Créer un compte gratuitement
                        </Link>
                    </p>
                </div>

                <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                    <div className="bg-white py-8 px-4 shadow-sm sm:rounded-3xl sm:px-10 border border-slate-100">
                        <form className="space-y-6" onSubmit={handleSubmit}>
                            <div>
                                <label htmlFor="username" className="block text-sm font-medium text-slate-700">
                                    Nom d'utilisateur
                                </label>
                                <div className="mt-1 relative rounded-xl shadow-sm">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <User className="h-5 w-5 text-slate-400" />
                                    </div>
                                    <input
                                        id="username"
                                        name="username"
                                        type="text"
                                        autoComplete="username"
                                        required
                                        className="focus:ring-brand focus:border-brand block w-full pl-10 sm:text-sm border-slate-300 rounded-xl py-3 px-4 bg-slate-50 border outline-none"
                                        placeholder="Ex: jean.dupont"
                                        value="Oussama.Naya"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-slate-700">
                                    Mot de passe
                                </label>
                                <div className="mt-1 relative rounded-xl shadow-sm">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-slate-400" />
                                    </div>
                                    <input
                                        id="password"
                                        name="password"
                                        type="password"
                                        autoComplete="current-password"
                                        required
                                        className="focus:ring-brand focus:border-brand block w-full pl-10 sm:text-sm border-slate-300 rounded-xl py-3 px-4 bg-slate-50 border outline-none"
                                        placeholder="••••••••"
                                    />
                                </div>
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <input
                                        id="remember-me"
                                        name="remember-me"
                                        type="checkbox"
                                        className="h-4 w-4 text-brand focus:ring-brand border-slate-300 rounded text-brand"
                                    />
                                    <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-900">
                                        Se souvenir de moi
                                    </label>
                                </div>

                                <div className="text-sm">
                                    <a href="#" className="font-medium text-brand hover:text-brand-dark">
                                        Mot de passe oublié ?
                                    </a>
                                </div>
                            </div>

                            <div>
                                <button
                                    type="submit"
                                    className="w-full btn-primary py-3"
                                >
                                    Se connecter
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
}
