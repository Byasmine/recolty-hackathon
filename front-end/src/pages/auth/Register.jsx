import { Link, useNavigate } from 'react-router-dom';
import { Leaf, User, Mail, Lock, Phone } from 'lucide-react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function Register() {
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        navigate('/dashboard');
    };

    return (
        <>
            <Header />
            <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
                <div className="sm:mx-auto sm:w-full sm:max-w-md">
                    <div className="flex justify-center">
                        <Link to="/" className="flex items-center gap-2 group">
                            <div className="bg-brand text-white p-3 rounded-2xl shadow-brand/20 shadow-lg">
                                <Leaf size={32} />
                            </div>
                        </Link>
                    </div>
                    <h2 className="mt-6 text-center text-3xl font-extrabold text-slate-900">
                        Créer un compte
                    </h2>
                    <p className="mt-2 text-center text-sm text-slate-600">
                        Ou{' '}
                        <Link to="/login" className="font-medium text-brand hover:text-brand-dark">
                            connectez-vous à votre compte existant
                        </Link>
                    </p>
                </div>

                <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                    <div className="bg-white py-8 px-4 shadow-sm sm:rounded-3xl sm:px-10 border border-slate-100">
                        <form className="space-y-5" onSubmit={handleSubmit}>
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-slate-700">Nom complet</label>
                                <div className="mt-1 relative rounded-xl shadow-sm">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <User className="h-5 w-5 text-slate-400" />
                                    </div>
                                    <input id="name" type="text" required className="focus:ring-brand focus:border-brand block w-full pl-10 sm:text-sm border-slate-300 rounded-xl py-3 px-4 bg-slate-50 border outline-none" placeholder="Jean Dupont" />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-slate-700">Email</label>
                                <div className="mt-1 relative rounded-xl shadow-sm">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Mail className="h-5 w-5 text-slate-400" />
                                    </div>
                                    <input id="email" type="email" required className="focus:ring-brand focus:border-brand block w-full pl-10 sm:text-sm border-slate-300 rounded-xl py-3 px-4 bg-slate-50 border outline-none" placeholder="nom@exemple.com" />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="phone" className="block text-sm font-medium text-slate-700">Téléphone</label>
                                <div className="mt-1 relative rounded-xl shadow-sm">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Phone className="h-5 w-5 text-slate-400" />
                                    </div>
                                    <input id="phone" type="tel" className="focus:ring-brand focus:border-brand block w-full pl-10 sm:text-sm border-slate-300 rounded-xl py-3 px-4 bg-slate-50 border outline-none" placeholder="+33 6 12 34 56 78" />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="role" className="block text-sm font-medium text-slate-700">Je suis un(e)</label>
                                <div className="mt-1">
                                    <select id="role" className="block w-full sm:text-sm border-slate-300 rounded-xl py-3 px-4 bg-slate-50 border outline-none focus:ring-brand focus:border-brand">
                                        <option value="farmer">Agriculteur</option>
                                        <option value="company">Entreprise agricole</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-slate-700">Mot de passe</label>
                                <div className="mt-1 relative rounded-xl shadow-sm">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-slate-400" />
                                    </div>
                                    <input id="password" type="password" required className="focus:ring-brand focus:border-brand block w-full pl-10 sm:text-sm border-slate-300 rounded-xl py-3 px-4 bg-slate-50 border outline-none" placeholder="••••••••" />
                                </div>
                            </div>

                            <div className="pt-2">
                                <button type="submit" className="w-full btn-primary py-3">
                                    S'inscrire
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
}
