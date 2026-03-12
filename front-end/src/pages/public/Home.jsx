import { Link } from 'react-router-dom';
import { Leaf, BarChart3, Users, Sprout, ArrowRight, Star, ChevronRight, Globe, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import Testimonials from '../../components/sections/Testimonials';
import Pricing from '../../components/sections/Pricing';
import FeatureSteps from '../../components/sections/FeatureSteps';
import FAQ from '../../components/sections/FAQ';
import Stats from '../../components/sections/Stats';
import Mobility from '../../components/sections/Mobility';
import { Badge } from '../../components/ui/Badge';

export default function Home() {
    return (
        <div className="bg-white">
            {/* Hero Section - Redesigned for WOW effect */}
            <section className="relative overflow-hidden bg-white pt-24 pb-20 lg:pt-32 lg:pb-32">
                {/* Background Decorations */}
                <div className="absolute top-0 inset-x-0 h-[800px] bg-gradient-to-b from-brand/5 via-white to-white -z-10"></div>
                <div className="absolute top-[20%] right-[5%] w-96 h-96 bg-brand/10 rounded-full blur-[120px] -z-10 animate-pulse"></div>
                <div className="absolute top-[40%] left-[5%] w-72 h-72 bg-emerald-100/30 rounded-full blur-[100px] -z-10 animate-pulse delay-700"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                    <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
                        {/* Floating Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-100 shadow-xl shadow-brand/5 text-slate-600 font-bold text-xs mb-8 group cursor-default"
                        >
                            <span className="flex h-2 w-2 rounded-full bg-brand animate-ping"></span>
                            <span className="tracking-widest uppercase">L'agriculture Tunisienne en Mode IA</span>
                            <ChevronRight size={14} className="text-slate-300 group-hover:text-brand transition-colors" />
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-6xl md:text-7xl lg:text-8xl font-black text-slate-900 tracking-tight leading-[0.9] mb-10"
                        >
                            Cultivez avec <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand via-emerald-500 to-blue-500">précision digitale</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-xl md:text-2xl text-slate-500 mb-12 max-w-2xl leading-relaxed"
                        >
                            Recolty transforme votre exploitation en une entreprise pilotée par la donnée. Gérez vos parcelles, vos équipes et vos finances en toute simplicité.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto"
                        >
                            <Link to="/register" className="btn-primary text-lg px-10 py-5 rounded-2xl shadow-2xl shadow-brand/30 hover:shadow-brand/40 group">
                                Commencer Gratuitement
                                <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link to="/about" className="btn-secondary text-lg px-10 py-5 rounded-2xl border-slate-200">
                                Voir la démo
                            </Link>
                        </motion.div>

                        {/* Trust Badges */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5, duration: 1 }}
                            className="mt-20 flex flex-wrap justify-center gap-8 md:gap-16 opacity-40 grayscale hover:grayscale-0 transition-all duration-500"
                        >
                            <div className="flex items-center gap-2 font-black text-lg text-slate-900"><Globe size={20} /> TUNISIE</div>
                            <div className="flex items-center gap-2 font-black text-lg text-slate-900"><ShieldCheck size={20} /> SÉCURISÉ</div>
                            <div className="flex items-center gap-2 font-black text-lg text-slate-900"><Star size={20} /> 4.9/5</div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Stats Bar */}
            <Stats />

            {/* Feature Steps Section (Workflow) */}
            <FeatureSteps />

            {/* Mobility Section (Offline focus) */}
            <Mobility />

            {/* Pricing Section */}
            <Pricing />

            {/* Testimonials Section */}
            <Testimonials />

            {/* FAQ Section */}
            <FAQ />
        </div>
    );
}
