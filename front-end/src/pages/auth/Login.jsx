import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Label } from '../../components/ui/Label';
import { Card, CardContent } from '../../components/ui/Card';
import { Leaf, Lock, ShieldCheck, Headphones, TrendingUp, ChevronRight, Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import PageBanner from '../../components/common/PageBanner';
import LanguageSwitcher from '../../components/LanguageSwitcher';

export default function Login() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [email, setEmail] = useState('oussama.naya');
    const [password, setPassword] = useState('');

    const handleQuickLogin = (role) => {
        if (role === 'agriculteur') {
            setEmail('ussama.naya');
            setPassword('agri123');
            localStorage.setItem('userRole', 'farmer');
            window.location.href = '/dashboard/farmer';
        } else if (role === 'agence') {
            setEmail('ussama.naya');
            setPassword('agence123');
            localStorage.setItem('userRole', 'admin');
            window.location.href = '/dashboard/admin';
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        let role = 'farmer';
        if (email.includes('agence') || email.includes('admin')) {
            role = 'admin';
        }

        localStorage.setItem('userRole', role);

        // Simulate auth logic
        await new Promise(resolve => setTimeout(resolve, 1500));
        setIsSubmitting(false);

        window.location.href = role === 'admin' ? '/dashboard/admin' : '/dashboard/farmer';
    };

    return (
        <div className="min-h-screen bg-white flex flex-col font-sans">
            <Header />
            <PageBanner
                title={t('login.title')}
                description={t('login_page.hero_desc')}
            />

            <main className="flex-grow">
                {/* Hero Auth Section */}
                <section className="relative overflow-hidden bg-slate-50 py-12 md:py-20">
                    <div className="absolute top-0 left-0 h-1/2 w-full bg-gradient-to-b from-brand/5 to-transparent pointer-events-none"></div>

                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            {/* Left Side: Illustration & Value Prop */}
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                                className="hidden lg:block space-y-8"
                            >
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand/10 text-brand font-bold text-sm">
                                    <Leaf size={16} />
                                    <span>{t('login_page.hero_badge')}</span>
                                </div>

                                <h1 className="text-5xl font-black text-slate-900 tracking-tight leading-tight">
                                    {t('login_page.hero_title').split('votre terre')[0]}<span className="text-brand">votre terre</span>.
                                </h1>

                                <p className="text-lg text-slate-500 max-w-md">
                                    {t('login_page.hero_desc')}
                                </p>

                                <div className="grid grid-cols-2 gap-6 pt-4">
                                    <div className="flex flex-col gap-2">
                                        <span className="text-3xl font-black text-slate-900">4.9/5</span>
                                        <span className="text-sm text-slate-500 font-medium">{t('login_page.avg_rating')}</span>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <span className="text-3xl font-black text-slate-900">+1.2k</span>
                                        <span className="text-sm text-slate-500 font-medium">{t('login_page.farms_managed')}</span>
                                    </div>
                                </div>

                                <div className="relative pt-8">
                                    <img
                                        src="/assets/dashboard_mockup.png"
                                        alt="Architecture Digitale Recolty"
                                        className="relative mx-auto h-[400px] w-full object-cover rounded-[3rem] shadow-2xl border-8 border-white"
                                    />
                                    <div className="absolute -bottom-4 -right-4 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-slate-50">
                                        <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-brand">
                                            <TrendingUp size={20} />
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Rendement</p>
                                            <p className="text-sm font-black text-slate-900">{t('login_page.yield_growth')}</p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Right Side: Login Card */}
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="flex justify-center"
                            >
                                <Card className="w-full max-w-md border-slate-100 shadow-2xl rounded-[2.5rem] bg-white overflow-hidden">
                                    <CardContent className="p-8 md:p-12 space-y-8">
                                        <div className="flex justify-end mb-4">
                                            <LanguageSwitcher />
                                        </div>
                                        <div className="text-center space-y-2">
                                            <h2 className="text-3xl font-black text-slate-900 tracking-tight">{t('login.title')}</h2>
                                            <p className="text-slate-500">{t('login.welcome')}</p>
                                        </div>

                                        <form className="space-y-5" onSubmit={handleSubmit}>
                                            <div className="space-y-2">
                                                <Label htmlFor="email" className="font-bold text-slate-700">{t('login.username')}</Label>
                                                <Input
                                                    id="email"
                                                    type="text"
                                                    placeholder={t('login.username')}
                                                    className="h-14 rounded-2xl border-slate-100"
                                                    value={email}
                                                    onChange={(e) => setEmail(e.target.value)}
                                                    required
                                                />
                                            </div>

                                            <div className="space-y-2">
                                                <div className="flex justify-between items-center">
                                                    <Label htmlFor="password" title="password" className="font-bold text-slate-700">{t('login.password')}</Label>
                                                    <a href="#" className="text-xs font-bold text-brand hover:underline">{t('login.forgot_password')}</a>
                                                </div>
                                                <Input
                                                    id="password"
                                                    type="password"
                                                    placeholder="••••••••"
                                                    className="h-14 rounded-2xl border-slate-100"
                                                    value={password}
                                                    onChange={(e) => setPassword(e.target.value)}
                                                    required
                                                />
                                            </div>

                                            <motion.div
                                                whileHover={{ scale: 1.01 }}
                                                whileTap={{ scale: 0.99 }}
                                            >
                                                <Button
                                                    type="submit"
                                                    disabled={isSubmitting}
                                                    className="w-full h-14 bg-brand hover:bg-emerald-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-brand/20 transition-all flex items-center justify-center gap-2"
                                                >
                                                    {isSubmitting ? (
                                                        <>
                                                            <Loader2 className="animate-spin" size={20} />
                                                            {t('login_page.checking')}
                                                        </>
                                                    ) : (
                                                        t('login.submit')
                                                    )}
                                                </Button>
                                            </motion.div>
                                        </form>

                                        <div className="relative">
                                            <div className="absolute inset-0 flex items-center">
                                                <div className="w-full border-t border-slate-100"></div>
                                            </div>
                                            <div className="relative flex justify-center text-xs uppercase">
                                                <span className="bg-white px-4 text-slate-400 font-bold tracking-widest">{t('login.or')}</span>
                                            </div>
                                        </div>

                                        <Button
                                            variant="secondary"
                                            className="w-full h-14 bg-slate-50 text-slate-700 border-slate-100 hover:bg-slate-100 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all"
                                        >
                                            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                                            </svg>
                                            {t('login.google')}
                                        </Button>

                                        <p className="text-center text-sm text-slate-500">
                                            {t('login.new_user')}{' '}
                                            <Link to="/register" className="text-brand font-bold hover:underline">
                                                {t('login.create_account')}
                                            </Link>
                                        </p>

                                        {/* Quick Access Section */}
                                        <div className="pt-6 border-t border-slate-50">
                                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest text-center mb-4">{t('login.quick_access')}</p>
                                            <div className="flex gap-3 mb-4">
                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    onClick={() => handleQuickLogin('agriculteur')}
                                                    className="flex-1 text-xs h-10 rounded-xl border-slate-200 hover:bg-slate-50 font-bold"
                                                >
                                                    {t('common.farmer')}
                                                </Button>
                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    onClick={() => handleQuickLogin('agence')}
                                                    className="flex-1 text-xs h-10 rounded-xl border-slate-200 hover:bg-slate-50 font-bold"
                                                >
                                                    {t('common.admin')}
                                                </Button>
                                            </div>

                                            {/* Test Credentials */}
                                            <div className="grid grid-cols-2 gap-2 text-[11px]">
                                                {/* Farmer */}
                                                <div className="bg-brand/5 border border-brand/10 rounded-2xl p-3 space-y-1">
                                                    <p className="font-black text-brand uppercase tracking-widest text-[10px] flex items-center gap-1">
                                                        🌾 {t('common.farmer')}
                                                    </p>
                                                    <p className="text-slate-500"><span className="font-bold text-slate-700">User:</span> oussama.naya</p>
                                                    <p className="text-slate-500"><span className="font-bold text-slate-700">Pass:</span> agri123</p>
                                                </div>
                                                {/* Admin */}
                                                <div className="bg-purple-50 border border-purple-100 rounded-2xl p-3 space-y-1">
                                                    <p className="font-black text-purple-500 uppercase tracking-widest text-[10px] flex items-center gap-1">
                                                        🛡️ Admin
                                                    </p>
                                                    <p className="text-slate-500"><span className="font-bold text-slate-700">User:</span> admin.recolty</p>
                                                    <p className="text-slate-500"><span className="font-bold text-slate-700">Pass:</span> agence123</p>
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Trust & Features Info */}
                <section className="py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid md:grid-cols-3 gap-12">
                            <motion.div
                                whileHover={{ y: -5 }}
                                className="space-y-4"
                            >
                                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-brand flex items-center justify-center">
                                    <ShieldCheck size={28} />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900">{t('login_page.secure_data_title')}</h3>
                                <p className="text-slate-500">{t('login_page.secure_data_desc')}</p>
                            </motion.div>

                            <motion.div
                                whileHover={{ y: -5 }}
                                className="space-y-4"
                            >
                                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-500 flex items-center justify-center">
                                    <Headphones size={28} />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900">{t('login_page.support_title')}</h3>
                                <p className="text-slate-500">{t('login_page.support_desc')}</p>
                            </motion.div>

                            <motion.div
                                whileHover={{ y: -5 }}
                                className="space-y-4"
                            >
                                <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-900 flex items-center justify-center">
                                    <Lock size={28} />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900">{t('login_page.access_control_title')}</h3>
                                <p className="text-slate-500">{t('login_page.access_control_desc')}</p>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Call to action for registration */}
                <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-brand/20 blur-[120px] rounded-full"></div>
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
                            <div className="max-w-xl space-y-6">
                                <div className="max-w-xl space-y-6">
                                    <h2 className="text-4xl font-extrabold tracking-tight">{t('login_page.not_partner')}</h2>
                                    <p className="text-slate-400 text-lg">{t('login_page.join_community')}</p>
                                </div>
                            </div>
                            <Link
                                to="/register"
                                className="group inline-flex items-center gap-3 px-8 py-5 bg-brand hover:bg-emerald-600 text-white rounded-2xl text-xl font-bold transition-all shadow-xl shadow-brand/20"
                            >
                                {t('login_page.create_free')}
                                <ChevronRight className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
