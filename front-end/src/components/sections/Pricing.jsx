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
            name: t('pricing.essentiel.name'),
            price: '0',
            yearlyPrice: '0',
            period: t('pricing.per_month'),
            features: [
                t('pricing.essentiel.f1'),
                t('pricing.essentiel.f2'),
                t('pricing.essentiel.f3'),
                t('pricing.essentiel.f4'),
                t('pricing.essentiel.f5'),
            ],
            description: t('pricing.essentiel.desc'),
            buttonText: t('pricing.start_free'),
            href: '/register',
            isPopular: false,
        },
        {
            name: t('pricing.professionnel.name'),
            price: '20',
            yearlyPrice: '200',
            period: t('pricing.per_month'),
            features: [
                t('pricing.professionnel.f1'),
                t('pricing.professionnel.f2'),
                t('pricing.professionnel.f3'),
                t('pricing.professionnel.f4'),
                t('pricing.professionnel.f5'),
                t('pricing.professionnel.f6'),
                t('pricing.professionnel.f7'),
            ],
            description: t('pricing.professionnel.desc'),
            buttonText: t('pricing.trial_14'),
            href: '/register',
            isPopular: true,
        },
        {
            name: t('pricing.entreprise.name'),
            price: '100',
            yearlyPrice: '1000',
            period: t('pricing.per_month'),
            features: [
                t('pricing.entreprise.f1'),
                t('pricing.entreprise.f2'),
                t('pricing.entreprise.f3'),
                t('pricing.entreprise.f4'),
                t('pricing.entreprise.f5'),
                t('pricing.entreprise.f6'),
                t('pricing.entreprise.f7'),
                t('pricing.entreprise.f8'),
            ],
            description: t('pricing.entreprise.desc'),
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
                                                currency: t('pricing.currency') === 'MAD' ? 'MAD' : 'USD', // Simple logic for now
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
