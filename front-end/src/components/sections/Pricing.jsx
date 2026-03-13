import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Check, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import NumberFlow from '@number-flow/react';

import { buttonVariants } from '../ui/Button';
import { Label } from '../ui/Label';
import { Switch } from '../ui/Switch';
import { useMediaQuery } from '../../hooks/use-media-query';
import { useTranslation } from 'react-i18next';
import { cn } from '../../lib/utils';

export default function Pricing() {
    const { t } = useTranslation();
    const plans = [
        {
            name: 'ESSENTIEL',
            price: '0',
            yearlyPrice: '0',
            period: t('pricing.per_month'),
            features: [
                '1 exploitation agricole',
                'Suivi de base des cultures',
                'Accès météo locale',
                'Gestion de stock limitée',
                'Support par communauté',
            ],
            description: 'Parfait pour les petits exploitants débutant le digital',
            buttonText: t('pricing.start_free'),
            href: '/register',
            isPopular: false,
        },
        {
            name: 'PROFESSIONNEL',
            price: '99',
            yearlyPrice: '79',
            period: t('pricing.per_month'),
            features: [
                'Exploitations illimitées',
                'Analyses de rendement avancées',
                'Gestion d\'équipe complète',
                'Assistant IA (Recolty AI)',
                'Support prioritaire 24h/7',
                'Exportation de rapports PDF',
                'Gestion financière intégrée',
            ],
            description: 'Idéal pour les fermes en croissance et entreprises',
            buttonText: t('pricing.trial_14'),
            href: '/register',
            isPopular: true,
        },
        {
            name: 'ENTREPRISE',
            price: '299',
            yearlyPrice: '239',
            period: t('pricing.per_month'),
            features: [
                'Tout de l\'offre Professionnel',
                'Solutions sur mesure',
                'Gestionnaire de compte dédié',
                'Intégration capteurs IoT',
                'Authentification SSO',
                'Sécurité avancée',
                'Contrats personnalisés',
                'Accords SLA garantis',
            ],
            description: 'Pour les grandes structures et coopératives',
            buttonText: t('pricing.contact_sales'),
            href: '/contact',
            isPopular: false,
        },
    ];
    const [isMonthly, setIsMonthly] = useState(true);
    const isDesktop = useMediaQuery('(min-width: 1024px)');
    const switchRef = useRef(null);

    const handleToggle = (checked) => {
        setIsMonthly(!checked);
        if (checked && switchRef.current) {
            const rect = switchRef.current.getBoundingClientRect();
            const x = rect.left + rect.width / 2;
            const y = rect.top + rect.height / 2;

            confetti({
                particleCount: 50,
                spread: 60,
                origin: {
                    x: x / window.innerWidth,
                    y: y / window.innerHeight,
                },
                colors: [
                    '#10b981', // brand color
                    '#3b82f6',
                    '#10b981',
                    '#f59e0b',
                ],
                ticks: 200,
                gravity: 1.2,
                decay: 0.94,
                startVelocity: 30,
                shapes: ['circle'],
            });
        }
    };

    return (
        <section className="py-24 bg-slate-50 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-16 space-y-4 text-center">
                    <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                        {t('pricing.title')}
                    </h2>
                    <p className="text-slate-600 text-lg max-w-2xl mx-auto italic">
                        {t('pricing.subtitle')}
                    </p>
                </div>

                <div className="mb-12 flex flex-col items-center justify-center gap-4">
                    <div className="flex items-center gap-4 p-1 bg-white rounded-full shadow-sm border border-slate-200">
                        <span className={cn("text-sm font-medium px-4 py-2 rounded-full transition-colors", isMonthly ? "bg-brand text-white" : "text-slate-500 hover:text-slate-700")}>
                            {t('pricing.monthly')}
                        </span>
                        <Label className="relative cursor-pointer">
                            <Switch
                                ref={switchRef}
                                checked={!isMonthly}
                                onCheckedChange={handleToggle}
                                className="relative"
                            />
                        </Label>
                        <span className={cn("text-sm font-medium px-4 py-2 rounded-full transition-colors", !isMonthly ? "bg-brand text-white" : "text-slate-500 hover:text-slate-700")}>
                            {t('pricing.yearly')}
                        </span>
                    </div>
                    <p className="text-brand font-bold text-sm bg-brand/10 px-3 py-1 rounded-full">
                        {t('pricing.save_20')}
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-3 relative">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={index}
                            initial={{ y: 50, opacity: 0 }}
                            whileInView={
                                isDesktop
                                    ? {
                                        y: plan.isPopular ? -20 : 0,
                                        opacity: 1,
                                        x: index === 2 ? -20 : index === 0 ? 20 : 0,
                                        scale: index === 0 || index === 2 ? 0.95 : 1.05,
                                    }
                                    : { y: 0, opacity: 1 }
                            }
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.8,
                                delay: index * 0.1,
                                type: 'spring',
                                stiffness: 100,
                                damping: 20,
                            }}
                            className={cn(
                                "bg-white relative rounded-3xl p-8 border border-slate-100 flex flex-col",
                                plan.isPopular ? 'ring-2 ring-brand shadow-xl z-20' : 'shadow-sm z-10',
                                !plan.isPopular && 'md:mt-4 md:mb-4'
                            )}
                        >
                            {plan.isPopular && (
                                <div className="bg-brand absolute -top-4 left-1/2 -translate-x-1/2 flex items-center rounded-full px-4 py-1 text-white shadow-lg">
                                    <Star className="h-4 w-4 fill-current mr-2" />
                                    <span className="text-sm font-bold">
                                        {t('pricing.popular')}
                                    </span>
                                </div>
                            )}

                            <div className="flex-1 flex flex-col">
                                <p className="text-slate-500 text-sm font-bold tracking-widest uppercase">
                                    {plan.name}
                                </p>

                                <div className="mt-6 flex items-baseline gap-x-2">
                                    <span className="text-slate-900 text-5xl font-extrabold tracking-tight">
                                        <NumberFlow
                                            value={isMonthly ? Number(plan.price) : Number(plan.yearlyPrice)}
                                            format={{
                                                style: 'currency',
                                                currency: t('pricing.currency') === 'TND' ? 'TND' : 'USD', // Simple logic for now
                                                minimumFractionDigits: 0,
                                                maximumFractionDigits: 0,
                                            }}
                                            transformTiming={{
                                                duration: 500,
                                                easing: 'ease-out',
                                            }}
                                            className="tabular-nums"
                                        />
                                    </span>
                                    {plan.price !== '0' && (plan.period && (
                                        <span className="text-slate-400 text-sm font-semibold">
                                            / {plan.period}
                                        </span>
                                    ))}
                                </div>

                                <p className="text-slate-400 text-xs mt-1">
                                    {isMonthly ? t('pricing.billed_monthly') : t('pricing.billed_yearly')}
                                </p>

                                <p className="text-slate-600 my-6 text-sm leading-relaxed">
                                    {plan.description}
                                </p>

                                <ul className="space-y-4 mb-8">
                                    {plan.features.map((feature, idx) => (
                                        <li key={idx} className="flex items-start gap-3">
                                            <div className="bg-brand/10 p-0.5 rounded-full mt-0.5">
                                                <Check className="text-brand h-4 w-4" />
                                            </div>
                                            <span className="text-slate-600 text-sm text-left">{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="mt-auto">
                                    <Link
                                        to={plan.href}
                                        className={cn(
                                            buttonVariants({
                                                variant: plan.isPopular ? 'default' : 'outline',
                                                size: 'lg',
                                            }),
                                            'w-full font-bold shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]',
                                            plan.isPopular ? 'shadow-brand/20' : 'shadow-slate-100'
                                        )}
                                    >
                                        {plan.buttonText}
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
