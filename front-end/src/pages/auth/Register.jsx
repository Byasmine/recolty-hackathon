import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Label } from '../../components/ui/Label';
import { Card, CardContent } from '../../components/ui/Card';
import {
    Leaf, User, Mail, Lock, Phone, Map, MapPin,
    Globe, ChevronRight, ChevronLeft, CheckCircle2,
    ShieldCheck, TrendingUp, Loader2
} from 'lucide-react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import PageBanner from '../../components/common/PageBanner';

// Pays d'Afrique — Maroc en priorité
const africaLocations = {
    "🇲🇦 Maroc": {
        "Casablanca-Settat": ["Casablanca", "Mohammedia", "El Jadida", "Settat", "Berrechid", "Benslimane"],
        "Rabat-Salé-Kénitra": ["Rabat", "Salé", "Kénitra", "Témara", "Skhirate"],
        "Marrakech-Safi": ["Marrakech", "Safi", "Essaouira", "Kelaat Sraghna", "Chichaoua"],
        "Fès-Meknès": ["Fès", "Meknès", "Taza", "Ifrane", "Boulemane", "Sefrou"],
        "Tanger-Tétouan-Al Hoceïma": ["Tanger", "Tétouan", "Al Hoceïma", "Larache", "Chefchaouen"],
        "L'Oriental": ["Oujda", "Nador", "Berkane", "Taourirt", "Jerada"],
        "Souss-Massa": ["Agadir", "Tiznit", "Taroudant", "Chtouka-Aït Baha", "Inezgane"],
        "Béni Mellal-Khénifra": ["Béni Mellal", "Khénifra", "Azilal", "Fquih Ben Salah", "Khouribga"],
        "Drâa-Tafilalet": ["Errachidia", "Ouarzazate", "Zagora", "Tinghir", "Midelt"],
        "Guelmim-Oued Noun": ["Guelmim", "Tan-Tan", "Sidi Ifni", "Assa-Zag"],
        "Laâyoune-Sakia El Hamra": ["Laâyoune", "Boujdour", "Tarfaya", "Es-Semara"],
        "Dakhla-Oued Ed-Dahab": ["Dakhla", "Aousserd"]
    },
    "🇩🇿 Algérie": {
        "Alger": ["Alger Centre", "Bab El Oued", "El Harrach", "Bir Mourad Raïs", "Kouba"],
        "Oran": ["Oran", "Aïn Turk", "Es Sénia", "Bir El Djir", "Arzew"],
        "Constantine": ["Constantine", "El Khroub", "Didouche Mourad", "Hamma Bouziane"],
        "Blida": ["Blida", "Boufarik", "Bougara", "Larbaa"],
        "Tlemcen": ["Tlemcen", "Ghazaouet", "Nedroma", "Maghnia"],
        "Sétif": ["Sétif", "El Eulma", "Aïn Oulmane", "Bougaa"],
        "Annaba": ["Annaba", "El Hadjar", "Berrahal", "El Bouni"],
        "Batna": ["Batna", "Barika", "Aïn Touta", "Merouana"]
    },
    "🇹🇳 Tunisie": {
        "Tunis": ["Tunis Médina", "La Marsa", "Carthage", "Sidi Bou Saïd", "Le Bardo"],
        "Sfax": ["Sfax Médina", "Sfax Ouest", "Sakiet Ezzit", "Agareb"],
        "Sousse": ["Sousse Ville", "Hammam Sousse", "Akouda", "M'saken"],
        "Nabeul": ["Nabeul", "Hammamet", "Korba", "Soliman"],
        "Ariana": ["Ariana Ville", "La Soukra", "Ettadhamen", "Raoued"],
        "Bizerte": ["Bizerte Nord", "Menzel Bourguiba", "Mateur"],
        "Monastir": ["Monastir Ville", "Moknine", "Ksar Hellal"],
        "Gabès": ["Gabès Médina", "Mareth", "El Hamma"]
    },
    "🇪🇬 Égypte": {
        "Le Caire": ["Le Caire Centre", "Héliopolis", "Nasr City", "Maadi", "Zamalek"],
        "Alexandrie": ["Alexandrie", "Smouha", "Gleem", "Montaza"],
        "Gizeh": ["Gizeh", "6 Octobre", "Cheikh Zayed", "Badrashin"],
        "Assouan": ["Assouan", "Koum Ombo", "Edfu"],
        "Louxor": ["Louxor", "Esna", "Armant"]
    },
    "🇸🇳 Sénégal": {
        "Dakar": ["Dakar Plateau", "Pikine", "Guédiawaye", "Rufisque", "Bargny"],
        "Thiès": ["Thiès", "Mbour", "Tivaouane", "Joal-Fadiouth"],
        "Saint-Louis": ["Saint-Louis", "Podor", "Richard-Toll", "Dagana"],
        "Kaolack": ["Kaolack", "Nioro du Rip", "Guinguinéo"]
    },
    "🇨🇮 Côte d'Ivoire": {
        "Abidjan": ["Cocody", "Plateau", "Yopougon", "Treichville", "Adjamé", "Marcory"],
        "Yamoussoukro": ["Yamoussoukro", "Attiégouakro"],
        "Bouaké": ["Bouaké Centre", "Bouaké Nord", "Sakassou"],
        "Daloa": ["Daloa", "Issia", "Zoukougbeu"]
    },
    "🇳🇬 Nigeria": {
        "Lagos": ["Lagos Island", "Ikeja", "Lekki", "Victoria Island", "Surulere"],
        "Abuja FCT": ["Abuja Central", "Gwagwalada", "Kuje"],
        "Kano": ["Kano Municipal", "Nassarawa", "Tarauni"],
        "Rivers": ["Port Harcourt", "Obio-Akpor", "Eleme"]
    },
    "🇰🇪 Kenya": {
        "Nairobi": ["Nairobi Central", "Westlands", "Embakasi", "Kasarani"],
        "Mombasa": ["Mombasa Island", "Likoni", "Nyali"],
        "Kisumu": ["Kisumu East", "Kisumu West", "Seme"],
        "Nakuru": ["Nakuru Town", "Naivasha", "Gilgil"]
    },
    "🇿🇦 Afrique du Sud": {
        "Gauteng": ["Johannesburg", "Pretoria", "Soweto", "Sandton", "Midrand"],
        "Western Cape": ["Le Cap", "Stellenbosch", "Paarl", "George"],
        "KwaZulu-Natal": ["Durban", "Pietermaritzburg", "Richards Bay"],
        "Eastern Cape": ["Port Elizabeth", "East London", "Mthatha"]
    },
    "🇬🇭 Ghana": {
        "Greater Accra": ["Accra", "Tema", "Madina", "Ashaiman"],
        "Ashanti": ["Kumasi", "Obuasi", "Ejisu"],
        "Western": ["Takoradi", "Sekondi", "Tarkwa"],
        "Brong-Ahafo": ["Sunyani", "Techiman", "Berekum"]
    },
    "🇨🇲 Cameroun": {
        "Centre": ["Yaoundé", "Mbalmayo", "Obala", "Eseka"],
        "Littoral": ["Douala", "Nkongsamba", "Edéa", "Loum"],
        "Adamaoua": ["Ngaoundéré", "Meiganga", "Tibati"],
        "Sud-Ouest": ["Buea", "Limbe", "Kumba"]
    },
    "🇪🇹 Éthiopie": {
        "Addis-Abeba": ["Bole", "Kirkos", "Kolfe Keranio", "Lideta"],
        "Oromia": ["Adama", "Jimma", "Dire Dawa", "Bishoftu"],
        "Amhara": ["Bahir Dar", "Gondar", "Dessie", "Debre Markos"]
    }
};

export default function Register() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedCountry, setSelectedCountry] = useState('🇲🇦 Maroc');
    const [selectedRegion, setSelectedRegion] = useState('');

    const nextStep = () => setStep(prev => Math.min(prev + 1, 3));
    const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (step < 3) {
            nextStep();
            return;
        }
        setIsSubmitting(true);
        // Simulate registration logic
        await new Promise(resolve => setTimeout(resolve, 2000));
        setIsSubmitting(false);
        navigate('/dashboard');
    };

    const stepVariants = {
        hidden: { opacity: 0, x: 20 },
        visible: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -20 }
    };

    return (
        <div className="min-h-screen bg-white flex flex-col font-sans">
            <Header />
            <PageBanner
                title={t('register.title')}
                description={t('register.subtitle')}
            />

            <main className="flex-grow">
                {/* Hero Auth Section */}
                <section className="relative overflow-hidden bg-slate-50 py-12 md:py-20">
                    <div className="absolute top-0 left-0 h-1/2 w-full bg-gradient-to-b from-brand/5 to-transparent pointer-events-none"></div>

                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                        <div className="grid lg:grid-cols-2 gap-12 items-start">
                            {/* Left Side: Illustration & Benefits */}
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                                className="hidden lg:block space-y-10"
                            >
                                <div className="space-y-6">
                                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand/10 text-brand font-bold text-sm">
                                        <Leaf size={16} />
                                        <span>{t('register.badge_hero')}</span>
                                    </div>
                                    <h1 className="text-5xl font-black text-slate-900 tracking-tight leading-tight">
                                        {t('register.why_title').split('Recolty')[0]}<span className="text-brand">Recolty</span> ?
                                    </h1>
                                </div>

                                <div className="space-y-6">
                                    {[
                                        { title: t('register.benefit1_title'), desc: t('register.benefit1_desc') },
                                        { title: t('register.benefit2_title'), desc: t('register.benefit2_desc') },
                                        { title: t('register.benefit3_title'), desc: t('register.benefit3_desc') }
                                    ].map((benefit, i) => (
                                        <div key={i} className="flex gap-4">
                                            <div className="mt-1 w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-brand flex-shrink-0">
                                                <CheckCircle2 size={16} />
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-slate-900">{benefit.title}</h3>
                                                <p className="text-slate-500 text-sm">{benefit.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="relative pt-6">
                                    <img
                                        src="/assets/farmer_tech.png"
                                        alt="Technologie Agricole"
                                        className="rounded-[2.5rem] shadow-2xl border-4 border-white h-80 w-full object-cover"
                                    />
                                    <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-3xl shadow-xl border border-slate-50 max-w-[200px]">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-brand">
                                                <TrendingUp size={16} />
                                            </div>
                                            <span className="font-black text-slate-900">{t('register.direct_stat')}</span>
                                        </div>
                                        <p className="text-xs text-slate-500 font-medium">{t('register.stat_desc')}</p>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Right Side: Register Card */}
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="flex justify-center"
                            >
                                <Card className="w-full max-w-lg border-slate-100 shadow-2xl rounded-[2.5rem] bg-white overflow-hidden">
                                    <CardContent className="p-8 md:p-10 space-y-8">
                                        {/* Stepper Header */}
                                        <div className="space-y-4">
                                            <div className="flex justify-between items-center px-2">
                                                {[1, 2, 3].map((s) => (
                                                    <div key={s} className="flex items-center">
                                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${step >= s ? 'bg-brand text-white shadow-lg shadow-brand/30' : 'bg-slate-100 text-slate-400'}`}>
                                                            {step > s ? <CheckCircle2 size={24} /> : s}
                                                        </div>
                                                        {s < 3 && (
                                                            <div className={`w-12 md:w-20 h-1 mx-2 rounded-full ${step > s ? 'bg-brand' : 'bg-slate-100'}`} />
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                            <div className="text-center">
                                                <h2 className="text-2xl font-black text-slate-900">
                                                    {step === 1 && t('register.step1_title')}
                                                    {step === 2 && t('register.step2_title')}
                                                    {step === 3 && t('register.step3_title')}
                                                </h2>
                                                <p className="text-slate-500 text-sm">{t('register.step_of', { step })}</p>
                                            </div>
                                        </div>

                                        <form className="space-y-5" onSubmit={handleSubmit}>
                                            <AnimatePresence mode="wait">
                                                {step === 1 && (
                                                    <motion.div
                                                        key="step1"
                                                        variants={stepVariants}
                                                        initial="hidden"
                                                        animate="visible"
                                                        exit="exit"
                                                        className="space-y-4"
                                                    >
                                                        <div className="space-y-2">
                                                            <Label htmlFor="name" className="font-bold text-slate-700">{t('register.name_label')}</Label>
                                                            <div className="relative">
                                                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                                                <Input id="name" required className="h-14 pl-12 rounded-2xl border-slate-100" placeholder={t('register.name_placeholder')} />
                                                            </div>
                                                        </div>
                                                        <div className="space-y-2">
                                                            <Label htmlFor="email" className="font-bold text-slate-700">{t('register.email_label')}</Label>
                                                            <div className="relative">
                                                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                                                <Input id="email" type="email" required className="h-14 pl-12 rounded-2xl border-slate-100" placeholder={t('register.email_placeholder')} />
                                                            </div>
                                                        </div>
                                                        <div className="space-y-2">
                                                            <Label htmlFor="phone" className="font-bold text-slate-700">{t('register.phone_label')}</Label>
                                                            <div className="relative">
                                                                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                                                <Input id="phone" type="tel" required className="h-14 pl-12 rounded-2xl border-slate-100" placeholder={t('register.phone_placeholder')} />
                                                            </div>
                                                        </div>
                                                    </motion.div>
                                                )}

                                                {step === 2 && (
                                                    <motion.div
                                                        key="step2"
                                                        variants={stepVariants}
                                                        initial="hidden"
                                                        animate="visible"
                                                        exit="exit"
                                                        className="space-y-4"
                                                    >
                                                        {/* Pays */}
                                                        <div className="space-y-2">
                                                            <Label htmlFor="country" className="font-bold text-slate-700">Pays</Label>
                                                            <div className="relative">
                                                                <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                                                <select
                                                                    id="country"
                                                                    required
                                                                    value={selectedCountry}
                                                                    onChange={(e) => { setSelectedCountry(e.target.value); setSelectedRegion(''); }}
                                                                    className="w-full h-14 pl-12 pr-4 rounded-2xl border border-slate-100 bg-white font-medium focus:ring-2 focus:ring-brand/20 outline-none appearance-none"
                                                                >
                                                                    {Object.keys(africaLocations).map(country => (
                                                                        <option key={country} value={country}>{country}</option>
                                                                    ))}
                                                                </select>
                                                            </div>
                                                        </div>

                                                        {/* Région */}
                                                        <div className="space-y-2">
                                                            <Label htmlFor="region" className="font-bold text-slate-700">{t('register.gov_label')}</Label>
                                                            <div className="relative">
                                                                <Map className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                                                <select
                                                                    id="region"
                                                                    required
                                                                    value={selectedRegion}
                                                                    onChange={(e) => setSelectedRegion(e.target.value)}
                                                                    className="w-full h-14 pl-12 pr-4 rounded-2xl border border-slate-100 bg-white font-medium focus:ring-2 focus:ring-brand/20 outline-none appearance-none"
                                                                >
                                                                    <option value="" disabled>{t('register.gov_placeholder')}</option>
                                                                    {selectedCountry && Object.keys(africaLocations[selectedCountry]).map(region => (
                                                                        <option key={region} value={region}>{region}</option>
                                                                    ))}
                                                                </select>
                                                            </div>
                                                        </div>

                                                        {/* Ville */}
                                                        <div className="space-y-2">
                                                            <Label htmlFor="city" className="font-bold text-slate-700">{t('register.city_label')}</Label>
                                                            <div className="relative">
                                                                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                                                <select
                                                                    id="city"
                                                                    required
                                                                    disabled={!selectedRegion}
                                                                    className="w-full h-14 pl-12 pr-4 rounded-2xl border border-slate-100 bg-white font-medium focus:ring-2 focus:ring-brand/20 outline-none appearance-none disabled:opacity-50"
                                                                >
                                                                    <option value="" disabled>{t('register.city_placeholder')}</option>
                                                                    {selectedRegion && africaLocations[selectedCountry][selectedRegion].map(city => (
                                                                        <option key={city} value={city}>{city}</option>
                                                                    ))}
                                                                </select>
                                                            </div>
                                                        </div>
                                                    </motion.div>
                                                )}

                                                {step === 3 && (
                                                    <motion.div
                                                        key="step3"
                                                        variants={stepVariants}
                                                        initial="hidden"
                                                        animate="visible"
                                                        exit="exit"
                                                        className="space-y-4"
                                                    >
                                                        <div className="space-y-2">
                                                            <Label htmlFor="role" className="font-bold text-slate-700">{t('register.profile_label')}</Label>
                                                            <div className="relative">
                                                                <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                                                <select
                                                                    id="role"
                                                                    required
                                                                    className="w-full h-14 pl-12 pr-4 rounded-2xl border border-slate-100 bg-white font-medium focus:ring-2 focus:ring-brand/20 outline-none appearance-none"
                                                                >
                                                                    <option value="farmer">{t('register.profile_independent')}</option>
                                                                    <option value="company">{t('register.profile_company')}</option>
                                                                    <option value="investor">{t('register.profile_investor')}</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <div className="space-y-2">
                                                            <Label htmlFor="password" title="password" className="font-bold text-slate-700">{t('register.password_label')}</Label>
                                                            <div className="relative">
                                                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                                                <Input id="password" type="password" required className="h-14 pl-12 rounded-2xl border-slate-100" placeholder={t('register.password_placeholder')} />
                                                            </div>
                                                        </div>
                                                        <div className="flex items-start gap-2 pt-2">
                                                            <input type="checkbox" id="terms" required className="mt-1 h-4 w-4 text-brand rounded focus:ring-brand" />
                                                            <label htmlFor="terms" className="text-xs text-slate-500 leading-relaxed font-medium">
                                                                {t('register.terms_accept')}
                                                            </label>
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>

                                            <div className="flex gap-4 pt-4">
                                                {step > 1 && (
                                                    <Button
                                                        type="button"
                                                        onClick={prevStep}
                                                        className="flex-1 h-14 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-2xl font-bold flex items-center justify-center gap-2"
                                                    >
                                                        <ChevronLeft size={20} />
                                                        {t('register.back')}
                                                    </Button>
                                                )}
                                                <Button
                                                    type="submit"
                                                    disabled={isSubmitting}
                                                    className="flex-[2] h-14 bg-brand hover:bg-emerald-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-brand/20 flex items-center justify-center gap-2 transition-all"
                                                >
                                                    {isSubmitting ? (
                                                        <>
                                                            <Loader2 className="animate-spin" size={20} />
                                                            {t('register.creating')}
                                                        </>
                                                    ) : (
                                                        <>
                                                            {step === 3 ? t('register.finalize') : t('register.next')}
                                                            {step < 3 && <ChevronRight size={20} />}
                                                        </>
                                                    )}
                                                </Button>
                                            </div>
                                        </form>

                                        <p className="text-center text-sm text-slate-500 pt-4 border-t border-slate-50">
                                            {t('register.already_partner')}{' '}
                                            <Link to="/login" className="text-brand font-bold hover:underline">
                                                {t('register.login_here')}
                                            </Link>
                                        </p>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Trust Footer */}
                <section className="py-12 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-400">
                        <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale transition-all hover:grayscale-0">
                            <div className="flex items-center gap-2">
                                <ShieldCheck size={24} />
                                <span className="font-bold text-sm">{t('register.trust_rgpd')}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Globe size={24} />
                                <span className="font-bold text-sm">{t('register.trust_available')}</span>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
