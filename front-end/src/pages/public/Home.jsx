import { Link } from 'react-router-dom';
import { Leaf, BarChart3, Users, Sprout, ArrowRight, Star, ChevronRight, Globe, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import React, { useState, useEffect } from 'react';
import Testimonials from '../../components/sections/Testimonials';
import Pricing from '../../components/sections/Pricing';
import FeatureSteps from '../../components/sections/FeatureSteps';
import FAQ from '../../components/sections/FAQ';
import Stats from '../../components/sections/Stats';
import Mobility from '../../components/sections/Mobility';
import { Badge } from '../../components/ui/Badge';

export default function Home() {
    const { t } = useTranslation();
    const [currentVideo, setCurrentVideo] = useState(0);

    const videos = [
        "/assets/video hero section 1.mp4",
        "/assets/video hero section 2.mp4",
        "/assets/video hero section 3.mp4",
        "/assets/video hero section 4.mp4"
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentVideo((prev) => (prev + 1) % videos.length);
        }, 8000); // Change video every 8 seconds
        return () => clearInterval(timer);
    }, [videos.length]);

    return (
        <div className="bg-white">
            {/* Hero Section - Redesigned for WOW effect */}
            <section className="relative overflow-hidden pt-24 pb-20 lg:pt-32 lg:pb-32 min-h-[90vh] flex items-center bg-slate-900">
                {/* Background Video Slider */}
                <div className="absolute inset-0 z-0">
                    <AnimatePresence mode="wait">
                        <motion.video
                            key={currentVideo}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.8 }} // Further increased for impact
                            exit={{ opacity: 0 }}
                            transition={{ duration: 1 }}
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="absolute inset-0 w-full h-full object-cover"
                        >
                            <source src={videos[currentVideo]} type="video/mp4" />
                        </motion.video>
                    </AnimatePresence>
                    {/* Balanced Overlays: Darker at the top for text contrast, fading to white for the rest of the page */}
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/40 to-white"></div>
                    <div className="absolute inset-0 backdrop-blur-[1px]"></div>
                </div>

                {/* Content Container - Raised above the video */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
                        {/* Floating Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-xl text-white font-bold text-xs mb-8 group cursor-default"
                        >
                            <span className="flex h-2 w-2 rounded-full bg-brand animate-ping"></span>
                            <span className="tracking-widest uppercase">{t('home.badge')}</span>
                            <ChevronRight size={14} className="text-white/30 group-hover:text-brand transition-colors" />
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-6xl md:text-7xl lg:text-8xl font-black text-white tracking-tight leading-[0.9] mb-10 drop-shadow-2xl"
                        >
                            {t('home.hero_title')}
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-xl md:text-2xl text-white/80 mb-12 max-w-2xl leading-relaxed drop-shadow-lg"
                        >
                            {t('home.hero_desc')}
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto"
                        >
                            <Link to="/register" className="btn-primary text-lg px-10 py-5 rounded-2xl shadow-2xl shadow-brand/30 hover:shadow-brand/40 group">
                                {t('common.get_started')}
                                <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link to="/about" className="btn-secondary text-lg px-10 py-5 rounded-2xl border-slate-200">
                                {t('common.learn_more')}
                            </Link>
                        </motion.div>

                        {/* Trust Badges */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5, duration: 1 }}
                            className="mt-20 flex flex-wrap justify-center gap-8 md:gap-16 text-white/60"
                        >
                            <div className="flex items-center gap-2 font-black text-lg"><Globe size={20} /> {t('home.trust_tunisia')}</div>
                            <div className="flex items-center gap-2 font-black text-lg"><ShieldCheck size={20} /> {t('home.trust_secure')}</div>
                            <div className="flex items-center gap-2 font-black text-lg"><Star size={20} /> {t('home.trust_rating')}</div>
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
