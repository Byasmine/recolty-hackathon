import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { NumberFlow } from '@number-flow/react';

export default function Stats() {
    const { t } = useTranslation();
    const stats = [
        { label: t('stats.hectares'), value: 12400, suffix: '+', color: 'text-brand' },
        { label: t('stats.farmers'), value: 3500, suffix: '+', color: 'text-emerald-500' },
        { label: t('stats.yield'), value: 25, suffix: '%', color: 'text-blue-500' },
        { label: t('stats.workers'), value: 18000, suffix: '+', color: 'text-purple-500' },
    ];
    return (
        <section className="py-12 bg-white border-y border-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
                    {stats.map((stat, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1, duration: 0.5 }}
                            className="flex flex-col items-center md:items-start text-center md:text-left"
                        >
                            <div className={`text-3xl md:text-4xl lg:text-5xl font-black tracking-tighter mb-2 ${stat.color}`}>
                                <NumberFlow
                                    value={stat.value}
                                    format={{ notation: 'standard' }}
                                />
                                <span>{stat.suffix}</span>
                            </div>
                            <p className="text-slate-500 text-xs md:text-sm font-bold uppercase tracking-widest">
                                {stat.label}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
