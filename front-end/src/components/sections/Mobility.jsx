import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, WifiOff, CloudSync, Map } from 'lucide-react';
import { Badge } from '../ui/Badge';

export default function Mobility() {
    return (
        <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="absolute top-[10%] left-[5%] w-64 h-64 bg-brand rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[10%] right-[5%] w-64 h-64 bg-emerald-500 rounded-full blur-[120px]"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
                    <div className="lg:w-1/2">
                        <Badge variant="outline" className="border-brand/30 text-brand mb-6 bg-brand/5">MOBILITÉ & CONNECTIVITÉ</Badge>
                        <h2 className="text-4xl md:text-5xl font-extrabold mb-8 leading-tight tracking-tight">
                            Gardez le contrôle, même <br />
                            <span className="text-brand">en plein champ</span>
                        </h2>
                        <p className="text-slate-400 text-lg md:text-xl leading-relaxed mb-10">
                            L'agriculture n'attend pas d'avoir du réseau. Recolty a été pensé pour le terrain :
                            saisissez vos tâches, vos présences et vos récoltes sans connexion internet.
                        </p>

                        <div className="space-y-8">
                            {[
                                {
                                    icon: <WifiOff className="text-brand" size={24} />,
                                    title: "Mode Hors-ligne complet",
                                    desc: "Enregistrez vos actions même dans les zones blanches. La synchronisation est automatique dès le retour du réseau."
                                },
                                {
                                    icon: <CloudSync className="text-brand" size={24} />,
                                    title: "Synchronisation Intelligente",
                                    desc: "Vos données sont sauvegardées localement et envoyées au cloud dès que possible sans aucune intervention."
                                },
                                {
                                    icon: <Map className="text-brand" size={24} />,
                                    title: "Géolocalisation Précise",
                                    desc: "Marquez les incidents ou les besoins d'irrigation précisément sur vos parcelles grâce au GPS de votre smartphone."
                                }
                            ].map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="flex gap-4"
                                >
                                    <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shadow-inner">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold mb-1">{item.title}</h3>
                                        <p className="text-slate-500">{item.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="lg:w-1/2 relative">
                        <motion.div
                            initial={{ y: 50, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="relative mx-auto w-[280px] sm:w-[320px] aspect-[9/19] bg-slate-800 rounded-[3rem] border-8 border-slate-700 shadow-2xl overflow-hidden shadow-brand/20 group"
                        >
                            <div className="absolute top-0 inset-x-0 h-6 bg-slate-700 rounded-b-xl mx-auto w-1/3 z-20"></div>
                            <img
                                src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop"
                                alt="Recolty App Preview"
                                className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700"
                            />
                            <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-slate-900 to-transparent">
                                <div className="bg-brand/20 backdrop-blur-md border border-brand/30 rounded-2xl p-4 text-center">
                                    <Smartphone className="mx-auto text-brand mb-2" size={32} />
                                    <p className="text-sm font-bold tracking-wider">APP MOBILE INCLUSE</p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Background floating elements */}
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand/10 rounded-full blur-2xl animate-pulse"></div>
                        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-emerald-500/10 rounded-full blur-2xl animate-pulse delay-700"></div>
                    </div>
                </div>
            </div>
        </section>
    );
}
