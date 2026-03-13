import { Leaf, Shield, Globe2, Target, History, Rocket } from 'lucide-react';
import PageBanner from '../../components/common/PageBanner';
import Team from '../../components/sections/Team';
import { Badge } from '../../components/ui/Badge';
import { motion } from 'framer-motion';

export default function About() {
    return (
        <div className="bg-white min-h-screen">
            <PageBanner
                title="À propos de Recolty"
                description="Découvrez l'histoire, les valeurs et les visages derrière la première plateforme de gestion agricole intelligente en Tunisie."
            />

            {/* Notre Histoire Section */}
            <section className="py-24 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="lg:w-1/2 relative">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl"
                            >
                                <img
                                    src="https://images.unsplash.com/photo-1595113316349-9fa4eb24f884?q=80&w=2072&auto=format&fit=crop"
                                    alt="L'origine de Recolty"
                                    className="w-full h-auto"
                                />
                            </motion.div>
                            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-brand/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
                            <div className="absolute -top-12 -left-12 inline-flex items-center gap-2 p-6 bg-white rounded-3xl shadow-xl border border-slate-50">
                                <History className="text-brand" size={32} />
                                <div>
                                    <p className="text-2xl font-bold text-slate-900">2026</p>
                                    <p className="text-sm text-slate-500 uppercase tracking-wider font-bold">Fondation</p>
                                </div>
                            </div>
                        </div>
                        <div className="lg:w-1/2">
                            <Badge variant="outline" className="border-brand text-brand mb-6">NOTRE HISTOIRE</Badge>
                            <h2 className="text-4xl font-extrabold text-slate-900 mb-8 leading-tight">
                                Une idée née de la passion <br /> pour la <span className="text-brand">terre tunisienne</span>
                            </h2>
                            <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
                                <p>
                                    Recolty n'est pas simplement une plateforme de gestion ; c'est le résultat d'une observation directe des défis auxquels font face nos agriculteurs locaux chaque jour.
                                </p>
                                <p>
                                    Tout a commencé dans les champs d'oliviers, où nous avons réalisé que la gestion d'une exploitation reposait trop souvent sur de simples carnets de notes et une mémoire infatigable, mais faillible.
                                </p>
                                <p>
                                    Nous avons décidé d'utiliser notre expertise technologique pour créer un pont entre la sagesse ancestrale de l'agriculteur et l'efficacité des outils numériques modernes.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Nos Valeurs Section */}
            <section className="py-24 bg-slate-50 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.05),transparent_50%)]"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <Badge variant="outline" className="border-brand text-brand mb-4">NOS PILIERS</Badge>
                        <h2 className="text-4xl font-extrabold text-slate-900 mb-6">Ce qui nous anime</h2>
                        <p className="text-slate-500 text-lg italic uppercase tracking-widest font-bold">
                            "Rendre l'agriculture plus humaine, plus connectée et plus rentable."
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-10">
                        {[
                            {
                                icon: <Leaf className="text-brand" size={32} />,
                                title: "Durabilité",
                                desc: "Nous privilégions des solutions qui respectent les ressources naturelles et favorisent la biodiversité tunisienne.",
                                color: "brand"
                            },
                            {
                                icon: <Shield className="text-blue-500" size={32} />,
                                title: "Confiance",
                                desc: "Vos données sont votre patrimoine. Nous assurons une transparence totale et une sécurité de niveau bancaire.",
                                color: "blue"
                            },
                            {
                                icon: <Globe2 className="text-purple-500" size={32} />,
                                title: "Inclusion",
                                desc: "Notre plateforme est pensée pour tous, des petits exploitants familiaux aux grandes coopératives agricoles.",
                                color: "purple"
                            }
                        ].map((valeur, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                            >
                                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 bg-${valeur.color}-50 text-${valeur.color}-500 shadow-inner`}>
                                    {valeur.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900 mb-4">{valeur.title}</h3>
                                <p className="text-slate-600 leading-relaxed text-lg">{valeur.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Vision 2030 Section */}
            <section className="py-24 relative overflow-hidden bg-slate-900 text-white">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-brand opacity-10 blur-[120px] rounded-full translate-x-1/2"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="flex flex-col lg:flex-row gap-16 items-center">
                        <div className="lg:w-3/5">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand/20 text-brand font-bold text-sm tracking-widest mb-8 border border-brand/30 uppercase">
                                <Target size={18} />
                                <span>Vision 2030</span>
                            </div>
                            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-10 leading-tight">
                                Vers une agriculture <br />
                                <span className="text-brand underline decoration-brand/30 decoration-8 underline-offset-8">100% connectée</span>
                            </h2>
                            <p className="text-xl text-slate-400 mb-12 leading-relaxed font-light">
                                Notre ambition est de devenir le partenaire indispensable de chaque exploitation en Tunisie, en intégrant l'IA agricole dans le quotidien pour anticiper les défis climatiques et économiques.
                            </p>
                            <div className="grid grid-cols-2 gap-8 mb-10">
                                <div>
                                    <p className="text-4xl font-bold text-brand mb-2">50,000+</p>
                                    <p className="text-slate-400 uppercase tracking-widest text-sm font-bold">Hectares gérés</p>
                                </div>
                                <div>
                                    <p className="text-4xl font-bold text-brand mb-2">1,000+</p>
                                    <p className="text-slate-400 uppercase tracking-widest text-sm font-bold">Partenaires</p>
                                </div>
                            </div>
                        </div>
                        <div className="lg:w-2/5">
                            <motion.div
                                initial={{ rotate: 10, opacity: 0 }}
                                whileInView={{ rotate: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                className="relative p-2 bg-gradient-to-br from-brand/50 to-emerald-500/50 rounded-[4rem] shadow-2xl shadow-brand/20"
                            >
                                <img
                                    src="https://images.unsplash.com/photo-1592982537447-7440770cbfc9?q=80&w=2045&auto=format&fit=crop"
                                    alt="Vision 2030"
                                    className="rounded-[3.8rem] w-full h-auto brightness-90 contrast-110"
                                />
                                <div className="absolute inset-x-0 -bottom-6 flex justify-center">
                                    <div className="bg-white text-slate-900 px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-3">
                                        <div className="p-2 bg-brand rounded-lg text-white">
                                            <Rocket size={20} />
                                        </div>
                                        <span className="font-bold tracking-tight">Accélération Digitale</span>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <Team />
        </div>
    );
}
