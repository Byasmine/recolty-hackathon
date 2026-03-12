import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Input } from '../../components/ui/Input';
import { Textarea } from '../../components/ui/Textarea';
import { Button } from '../../components/ui/Button';
import Globe from '../../components/ui/Globe';
import { SparklesCore } from '../../components/ui/Sparkles';
import { Label } from '../../components/ui/Label';
import { Badge } from '../../components/ui/Badge';
import {
    Check,
    Loader2,
    Send,
    MessageSquare,
    Phone,
    Mail,
    MapPin,
    Users,
    Headphones,
    Briefcase,
    Linkedin,
    Facebook,
    Instagram,
    ChevronRight
} from 'lucide-react';
import PageBanner from '../../components/common/PageBanner';

export default function Contact() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const formRef = useRef(null);
    const isInView = useInView(formRef, { once: true, amount: 0.3 });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            console.log('Submission:', { name, email, message });
            await new Promise((resolve) => setTimeout(resolve, 1500));
            setName('');
            setEmail('');
            setMessage('');
            setIsSubmitted(true);
            setTimeout(() => setIsSubmitted(false), 5000);
        } catch (error) {
            console.error('Submission error:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const supportChannels = [
        {
            icon: <Users className="text-brand" size={24} />,
            title: "Service Commercial",
            desc: "Pour toute demande de démonstration ou d'offre personnalisée.",
            email: "sales@recolty.tn",
            color: "bg-emerald-50"
        },
        {
            icon: <Headphones className="text-blue-500" size={24} />,
            title: "Support Technique",
            desc: "Besoin d'aide sur la plateforme ? Notre équipe technique vous répond.",
            email: "support@recolty.tn",
            color: "bg-blue-50"
        },
        {
            icon: <Briefcase className="text-purple-500" size={24} />,
            title: "Partenariats",
            desc: "Vous souhaitez devenir un partenaire Recolty ou proposer une collaboration.",
            email: "partners@recolty.tn",
            color: "bg-purple-50"
        }
    ];

    return (
        <div className="bg-white min-h-screen">
            <PageBanner
                title="Contactez-nous"
                description="Une question sur nos solutions agricoles ? Notre équipe d'experts est à votre écoute pour vous accompagner dans votre transition digitale."
            />

            {/* Support Channels Grid */}
            <section className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <Badge variant="outline" className="border-brand text-brand mb-4">NOS CANAUX</Badge>
                        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">Comment pouvons-nous vous aider ?</h2>
                        <p className="text-slate-500 text-lg">Choisissez le service qui correspond le mieux à votre besoin pour une réponse plus rapide.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {supportChannels.map((channel, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-xl transition-all group"
                            >
                                <div className={`w-14 h-14 ${channel.color} rounded-2xl flex items-center justify-center mb-6 shadow-inner`}>
                                    {channel.icon}
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3">{channel.title}</h3>
                                <p className="text-slate-600 mb-6">{channel.desc}</p>
                                <a href={`mailto:${channel.email}`} className="flex items-center gap-2 text-brand font-bold group-hover:gap-3 transition-all">
                                    {channel.email}
                                    <ChevronRight size={16} />
                                </a>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Main Form & Interactive Section */}
            <section className="relative w-full overflow-hidden py-24">
                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="border border-slate-100 bg-white shadow-2xl overflow-hidden rounded-[3rem]">
                        <div className="grid lg:grid-cols-2">
                            <div className="relative p-10 md:p-16" ref={formRef}>
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                                    transition={{ duration: 0.5, delay: 0.1 }}
                                    className="relative"
                                >
                                    <Badge variant="outline" className="border-brand text-brand mb-6">ENVOYEZ UN MESSAGE</Badge>
                                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-none mb-4">
                                        Parlons de votre <span className="text-brand">exploitation</span>
                                    </h2>
                                    <p className="text-slate-500 text-lg mb-8">Remplissez ce formulaire et nous reviendrons vers vous sous 24h.</p>

                                    <SparklesCore
                                        id="contact-sparkles"
                                        background="transparent"
                                        minSize={0.6}
                                        maxSize={1.4}
                                        particleDensity={50}
                                        className="absolute inset-x-0 -top-10 h-24 w-full pointer-events-none"
                                        particleColor="#10b981"
                                    />
                                </motion.div>

                                <motion.form
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                                    transition={{ duration: 0.5, delay: 0.3 }}
                                    onSubmit={handleSubmit}
                                    className="space-y-6"
                                >
                                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label htmlFor="name" className="text-slate-700 font-bold">Nom Complet</Label>
                                            <Input
                                                id="name"
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                                placeholder="Votre nom"
                                                required
                                                className="rounded-2xl border-slate-100 py-6"
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="email" className="text-slate-700 font-bold">Email</Label>
                                            <Input
                                                id="email"
                                                type="email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                placeholder="agriculteur@recolty.tn"
                                                required
                                                className="rounded-2xl border-slate-100 py-6"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="message" className="text-slate-700 font-bold">Votre Message</Label>
                                        <Textarea
                                            id="message"
                                            value={message}
                                            onChange={(e) => setMessage(e.target.value)}
                                            placeholder="Comment pouvons-nous vous aider ?"
                                            required
                                            className="h-40 resize-none rounded-2xl border-slate-100 p-4"
                                        />
                                    </div>

                                    <motion.div
                                        whileHover={{ scale: 1.01 }}
                                        whileTap={{ scale: 0.99 }}
                                    >
                                        <Button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="w-full h-14 bg-brand hover:bg-emerald-600 text-white rounded-2xl text-lg font-bold shadow-xl shadow-brand/20 transition-all flex items-center justify-center gap-3"
                                        >
                                            {isSubmitting ? (
                                                <>
                                                    <Loader2 className="animate-spin" size={20} />
                                                    Envoi en cours...
                                                </>
                                            ) : isSubmitted ? (
                                                <>
                                                    <Check size={20} />
                                                    Message envoyé !
                                                </>
                                            ) : (
                                                <>
                                                    <Send size={20} />
                                                    Envoyer le message
                                                </>
                                            )}
                                        </Button>
                                    </motion.div>
                                </motion.form>
                            </div>

                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                                transition={{ duration: 0.5, delay: 0.5 }}
                                className="bg-slate-900 lg:m-6 lg:rounded-[2.5rem] relative flex items-center justify-center overflow-hidden p-12 text-white"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-brand/20 to-transparent"></div>

                                <div className="relative z-10 text-center max-w-sm">
                                    <div className="mb-10 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm">
                                        <MessageSquare size={16} className="text-brand" />
                                        <span className="text-xs font-bold tracking-widest uppercase">Support local</span>
                                    </div>

                                    <h3 className="text-3xl md:text-4xl font-extrabold mb-6 leading-tight text-white">
                                        Une présence <span className="text-brand">proche</span> de <br /> vos champs.
                                    </h3>

                                    <p className="text-slate-400 text-lg mb-12">
                                        De Bizerte à Tataouine, Recolty digitalise les exploitations sur tout le territoire tunisien.
                                    </p>

                                    <div className="flex justify-center transition-all duration-700 hover:scale-110">
                                        <Globe
                                            scale={1.3}
                                            baseColor={[0.06, 0.72, 0.51]}
                                            glowColor={[0.1, 0.8, 0.6]}
                                        />
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Local Presence & Social Section */}
            <section className="py-24 border-t border-slate-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-8 tracking-tight">Où nous trouver ?</h2>
                            <div className="space-y-8">
                                <div className="flex gap-6">
                                    <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-brand shadow-sm border border-slate-100">
                                        <MapPin size={28} />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-slate-900 mb-1">Siège Social</h4>
                                        <p className="text-slate-600">Avenue Habib Bourguiba, Berges du Lac 1,<br />1053 Tunis, Tunisie</p>
                                    </div>
                                </div>
                                <div className="flex gap-6">
                                    <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-brand shadow-sm border border-slate-100">
                                        <Phone size={28} />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-slate-900 mb-1">Téléphone</h4>
                                        <p className="text-slate-600">+216 71 000 000 (Lun-Ven, 8h-18h)</p>
                                    </div>
                                </div>
                                <div className="flex gap-6">
                                    <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-brand shadow-sm border border-slate-100">
                                        <Mail size={28} />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-slate-900 mb-1">Email Général</h4>
                                        <p className="text-slate-600">contact@recolty.tn</p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-12">
                                <p className="text-slate-900 font-bold mb-6">Suivez notre actualité :</p>
                                <div className="flex gap-4">
                                    {[
                                        { icon: <Linkedin size={20} />, link: "#" },
                                        { icon: <Facebook size={20} />, link: "#" },
                                        { icon: <Instagram size={20} />, link: "#" }
                                    ].map((social, idx) => (
                                        <a
                                            key={idx}
                                            href={social.link}
                                            className="w-12 h-12 rounded-xl bg-slate-900 text-white flex items-center justify-center hover:bg-brand transition-colors"
                                        >
                                            {social.icon}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="relative">
                            <div className="aspect-[4/3] bg-slate-50 rounded-[3rem] overflow-hidden border border-slate-100 shadow-inner group">
                                {/* Stylized Tunisia placeholder */}
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <motion.div
                                        initial={{ opacity: 0.5 }}
                                        animate={{ opacity: [0.5, 0.8, 0.5] }}
                                        transition={{ duration: 4, repeat: Infinity }}
                                        className="w-48 h-96 bg-brand/20 blur-[60px] rounded-full rotate-12"
                                    />
                                    <div className="relative text-center">
                                        <div className="p-4 bg-white rounded-2xl shadow-xl border border-slate-50 inline-block mb-4">
                                            <Map size={32} className="text-brand" />
                                        </div>
                                        <p className="text-slate-900 font-bold">Tunisie</p>
                                        <p className="text-slate-500 text-sm italic">Couverture nationale</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

const Map = ({ size, className }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon>
        <line x1="8" y1="2" x2="8" y2="18"></line>
        <line x1="16" y1="6" x2="16" y2="22"></line>
    </svg>
);
