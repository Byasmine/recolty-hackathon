import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../lib/utils';
import { Sprout, BarChart3, Users, LayoutDashboard } from 'lucide-react';

const features = [
    {
        step: 'Étape 1',
        title: 'Planifiez vos Cultures',
        content:
            'Définissez vos parcelles, choisissez vos variétés et planifiez vos cycles de récolte en quelques clics.',
        icon: <Sprout className="text-brand h-6 w-6" />,
        image:
            'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=2070&auto=format&fit=crop',
    },
    {
        step: 'Étape 2',
        title: 'Suivi en Temps Réel',
        content:
            'Surveillez l\'état de vos champs, la météo et les besoins en irrigation grâce à nos outils de monitoring.',
        icon: <BarChart3 className="text-brand h-6 w-6" />,
        image:
            'https://images.unsplash.com/photo-1560493676-04071c5f467b?q=80&w=2068&auto=format&fit=crop',
    },
    {
        step: 'Étape 3',
        title: 'Gérez vos Équipes',
        content:
            'Assignez des tâches, suivez les présences et automatisez le calcul des salaires de vos ouvriers agricoles.',
        icon: <Users className="text-brand h-6 w-6" />,
        image:
            'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=2070&auto=format&fit=crop',
    },
    {
        step: 'Étape 4',
        title: 'Optimisez vos Revenus',
        content:
            'Analysez vos coûts et vos bénéfices pour prendre les meilleures décisions pour votre prochaine saison.',
        icon: <LayoutDashboard className="text-brand h-6 w-6" />,
        image:
            'https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=2070&auto=format&fit=crop',
    },
];

export default function FeatureSteps() {
    const [currentFeature, setCurrentFeature] = useState(0);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            if (progress < 100) {
                setProgress((prev) => prev + 100 / (4000 / 100));
            } else {
                setCurrentFeature((prev) => (prev + 1) % features.length);
                setProgress(0);
            }
        }, 100);

        return () => clearInterval(timer);
    }, [progress, currentFeature]);

    return (
        <section className="py-20 lg:py-32 bg-white">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="relative mx-auto mb-16 max-w-3xl text-center md:mb-24">
                    <div className="relative z-10">
                        <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl mb-6">
                            Modernisez votre ferme en <span className="text-brand">4 étapes</span>
                        </h2>
                        <p className="text-slate-600 text-lg md:text-xl leading-relaxed">
                            Recolty vous accompagne à chaque phase de votre production pour garantir une gestion fluide,
                            humaine et rentable de votre exploitation.
                        </p>
                    </div>
                    <div
                        className="absolute inset-0 mx-auto h-44 max-w-xs blur-[118px] opacity-20"
                        style={{
                            background:
                                'linear-gradient(152.92deg, rgba(16, 185, 129, 0.4) 4.54%, rgba(16, 185, 129, 0.26) 34.2%, rgba(16, 185, 129, 0.1) 77.55%)',
                        }}
                    ></div>
                </div>

                <div className="flex flex-col gap-12 lg:grid lg:grid-cols-2 lg:gap-16 items-center">
                    <div className="order-2 lg:order-1 space-y-6">
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                className={cn(
                                    "relative flex items-start gap-4 p-6 rounded-3xl border transition-all duration-500 cursor-pointer",
                                    index === currentFeature
                                        ? "border-brand/20 bg-brand/5 shadow-sm"
                                        : "border-transparent hover:bg-slate-50"
                                )}
                                onClick={() => {
                                    setCurrentFeature(index);
                                    setProgress(0);
                                }}
                                initial={{ opacity: 0.5, x: -20 }}
                                animate={{
                                    opacity: index === currentFeature ? 1 : 0.5,
                                    x: 0,
                                    scale: index === currentFeature ? 1 : 0.98,
                                }}
                                transition={{ duration: 0.5 }}
                            >
                                {/* Progress bar for active feature */}
                                {index === currentFeature && (
                                    <div className="absolute left-0 top-0 h-full w-1 bg-brand rounded-l-3xl overflow-hidden">
                                        <motion.div
                                            className="w-full bg-brand origin-top"
                                            initial={{ scaleY: 0 }}
                                            animate={{ scaleY: progress / 100 }}
                                            transition={{ duration: 0.1, ease: "linear" }}
                                        />
                                    </div>
                                )}

                                <div className={cn(
                                    "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border transition-colors",
                                    index === currentFeature
                                        ? "border-brand/30 bg-white text-brand shadow-sm"
                                        : "border-slate-200 bg-white text-slate-400"
                                )}>
                                    {feature.icon}
                                </div>

                                <div className="flex-1">
                                    <h3 className={cn(
                                        "text-xl font-bold mb-2 transition-colors",
                                        index === currentFeature ? "text-slate-900" : "text-slate-500"
                                    )}>
                                        {feature.title}
                                    </h3>
                                    <p className={cn(
                                        "text-sm md:text-base leading-relaxed transition-colors",
                                        index === currentFeature ? "text-slate-600" : "text-slate-400"
                                    )}>
                                        {feature.content}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div
                        className={cn(
                            "relative order-1 lg:order-2 h-[300px] sm:h-[400px] lg:h-[500px] overflow-hidden rounded-[2.5rem] border border-slate-100 shadow-2xl",
                        )}
                    >
                        <AnimatePresence mode="wait">
                            {features.map(
                                (feature, index) =>
                                    index === currentFeature && (
                                        <motion.div
                                            key={index}
                                            className="absolute inset-0 overflow-hidden"
                                            initial={{ y: 20, opacity: 0 }}
                                            animate={{ y: 0, opacity: 1 }}
                                            exit={{ y: -20, opacity: 0 }}
                                            transition={{ duration: 0.4, ease: 'easeOut' }}
                                        >
                                            <img
                                                src={feature.image}
                                                alt={feature.title}
                                                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                                            />
                                            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent" />

                                            <div className="absolute bottom-8 left-8 right-8 text-white">
                                                <span className="inline-block px-3 py-1 rounded-full bg-brand text-white text-xs font-bold uppercase tracking-wider mb-3">
                                                    {feature.step}
                                                </span>
                                                <h4 className="text-2xl font-bold">{feature.title}</h4>
                                            </div>
                                        </motion.div>
                                    ),
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}
