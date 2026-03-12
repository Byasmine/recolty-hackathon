import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Mail } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Badge } from '../ui/Badge';

function FAQItem({ question, answer, index }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
                duration: 0.3,
                delay: index * 0.1,
                ease: 'easeOut',
            }}
            className={cn(
                'group border-slate-200 rounded-2xl border bg-white mb-3 overflow-hidden',
                'transition-all duration-300 ease-in-out',
                isOpen ? 'shadow-md border-brand/30' : 'hover:border-brand/20 hover:shadow-sm',
            )}
        >
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 cursor-pointer"
            >
                <h3
                    className={cn(
                        'text-left text-base font-bold transition-colors duration-200',
                        'text-slate-700',
                        isOpen && 'text-brand',
                    )}
                >
                    {question}
                </h3>
                <motion.div
                    animate={{
                        rotate: isOpen ? 180 : 0,
                    }}
                    transition={{
                        duration: 0.3,
                        ease: 'easeInOut',
                    }}
                    className={cn(
                        'shrink-0 rounded-full p-1 transition-colors duration-200',
                        isOpen ? 'bg-brand/10 text-brand' : 'bg-slate-50 text-slate-400',
                    )}
                >
                    <ChevronDown className="h-4 w-4" />
                </motion.div>
            </button>
            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{
                            height: 'auto',
                            opacity: 1,
                            transition: {
                                height: {
                                    duration: 0.4,
                                    ease: [0.04, 0.62, 0.23, 0.98],
                                },
                                opacity: {
                                    duration: 0.25,
                                    delay: 0.1,
                                },
                            },
                        }}
                        exit={{
                            height: 0,
                            opacity: 0,
                            transition: {
                                height: {
                                    duration: 0.3,
                                    ease: 'easeInOut',
                                },
                                opacity: {
                                    duration: 0.2,
                                },
                            },
                        }}
                    >
                        <div className="border-slate-100 border-t px-6 py-5 bg-slate-50/30">
                            <motion.p
                                initial={{ y: -8, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                exit={{ y: -8, opacity: 0 }}
                                transition={{
                                    duration: 0.3,
                                    ease: 'easeOut',
                                }}
                                className="text-slate-600 text-sm md:text-base leading-relaxed"
                            >
                                {answer}
                            </motion.p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

export default function FAQ() {
    const faqs = [
        {
            question: 'Qu\'est-ce qui rend Recolty unique pour les agriculteurs tunisiens ?',
            answer:
                "Recolty est conçu spécifiquement pour les réalités du terrain en Tunisie. Il combine une interface ultra-simple (utilisable même en plein champ) avec une intelligence artificielle qui analyse vos parcelles, gère vos ouvriers et optimise vos marges, le tout en tenant compte des variétés locales.",
        },
        {
            question: 'Comment puis-je personnaliser le suivi de mes cultures ?',
            answer:
                'Vous pouvez créer des projets spécifiques pour chaque type de culture (oliviers, blé, vigne, agrumes...). Chaque projet possède ses propres indicateurs, rappels d\'irrigation et suivis de traitements sanitaires personnalisables.',
        },
        {
            question: 'Mes données d\'exploitation sont-elles sécurisées ?',
            answer:
                "Absolument. La sécurité est notre priorité absolue. Vos données sont cryptées et stockées sur des serveurs sécurisés. Vous restez l'unique propriétaire de vos informations agricoles et elles ne sont jamais partagées sans votre consentement explicite.",
        },
        {
            question: 'Puis-je utiliser Recolty sans connexion internet ?',
            answer:
                'Recolty propose un mode "terrain" qui vous permet de saisir des données (présences des ouvriers, notes de récolte) même lorsque vous n\'avez pas de réseau. Dès que vous retrouvez une connexion, les données se synchronisent automatiquement avec votre tableau de bord.',
        },
        {
            question: 'L\'essai gratuit est-il vraiment sans engagement ?',
            answer:
                "Tout à fait. Notre formule 'Essentiel' est gratuite à vie pour les petites structures. Pour les formules Pro, vous bénéficiez de 14 jours d'essai complet sans avoir à saisir de carte bancaire. Si vous n'êtes pas convaincu, vous pouvez arrêter à tout moment.",
        },
    ];

    return (
        <section className="bg-white relative w-full overflow-hidden py-24">
            {/* Decorative elements */}
            <div className="bg-brand/5 absolute top-20 -left-20 h-64 w-64 rounded-full blur-3xl opacity-50" />
            <div className="bg-brand/5 absolute -right-20 bottom-20 h-64 w-64 rounded-full blur-3xl opacity-50" />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mx-auto mb-16 max-w-2xl text-center"
                >
                    <Badge
                        variant="outline"
                        className="border-brand text-brand mb-4 px-4 py-1.5 text-[10px] font-bold tracking-widest uppercase rounded-full"
                    >
                        QUESTIONS FRÉQUENTES
                    </Badge>

                    <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl mb-6">
                        Tout ce que vous devez savoir sur <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-emerald-400">Recolty</span>
                    </h2>
                    <p className="text-slate-500 text-lg">
                        Vous avez des questions sur la gestion de votre exploitation ? Nous avons les réponses.
                    </p>
                </motion.div>

                <div className="mx-auto max-w-3xl">
                    {faqs.map((faq, index) => (
                        <FAQItem key={index} {...faq} index={index} />
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className={cn('mx-auto mt-16 max-w-lg rounded-3xl p-8 text-center bg-slate-50 border border-slate-100 shadow-sm')}
                >
                    <div className="bg-brand text-white mb-6 inline-flex items-center justify-center rounded-2xl p-3 shadow-lg shadow-brand/20">
                        <Mail className="h-6 w-6" />
                    </div>
                    <h4 className="text-slate-900 text-xl font-bold mb-2">
                        Encore des questions ?
                    </h4>
                    <p className="text-slate-500 mb-8">
                        Notre équipe est là pour vous aider à optimiser votre transition numérique.
                    </p>
                    <button
                        type="button"
                        className={cn(
                            'rounded-xl px-8 py-4 text-base font-bold transition-all duration-300',
                            'bg-slate-900 text-white hover:bg-slate-800 shadow-lg hover:shadow-xl',
                            'active:scale-95'
                        )}
                    >
                        Contacter le Support
                    </button>
                </motion.div>
            </div>
        </section>
    );
}
