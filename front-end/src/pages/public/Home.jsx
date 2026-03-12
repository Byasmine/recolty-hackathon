import { Link } from 'react-router-dom';
import { Leaf, BarChart3, Users, Sprout, ArrowRight } from 'lucide-react';
import Testimonials from '../../components/sections/Testimonials';
import Pricing from '../../components/sections/Pricing';

export default function Home() {
    return (
        <div className="bg-slate-50">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-white py-20 lg:py-32">
                <div className="absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-brand/5 to-transparent"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                    <div className="text-center max-w-3xl mx-auto">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand/10 text-brand font-medium text-sm mb-6">
                            <Sprout size={16} />
                            <span>L'agriculture de demain commence ici</span>
                        </div>
                        <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight mb-8">
                            Gérez votre exploitation <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-emerald-400">intelligemment</span>
                        </h1>
                        <p className="text-xl text-slate-600 mb-10 leading-relaxed">
                            Recolty centralise vos cultures, vos équipes, et vos finances dans une seule plateforme moderne. Optimisez vos récoltes avec notre assistant IA.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link to="/register" className="btn-primary text-lg px-8 py-4">
                                Commencer gratuitement
                                <ArrowRight size={20} />
                            </Link>
                            <Link to="/about" className="btn-secondary text-lg px-8 py-4">
                                Découvrir la plateforme
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Preview */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                            <div className="bg-blue-50 w-14 h-14 rounded-2xl flex items-center justify-center text-blue-500 mb-6">
                                <BarChart3 size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">Suivi de Production</h3>
                            <p className="text-slate-600">Analysez vos rendements par parcelle et anticipez vos récoltes avec des graphiques en temps réel.</p>
                        </div>
                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                            <div className="bg-brand/10 w-14 h-14 rounded-2xl flex items-center justify-center text-brand mb-6">
                                <Sprout size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">Gestion des Cultures</h3>
                            <p className="text-slate-600">Planifiez vos projets agricoles (blé, vigne, olives...) comme des mini-entreprises indépendantes.</p>
                        </div>
                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                            <div className="bg-purple-50 w-14 h-14 rounded-2xl flex items-center justify-center text-purple-500 mb-6">
                                <Users size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">Ressources Humaines</h3>
                            <p className="text-slate-600">Gérez le personnel, calculez les salaires et suivez les présences sans effort.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <Testimonials />

            {/* Pricing Section */}
            <Pricing />
        </div>
    );
}
