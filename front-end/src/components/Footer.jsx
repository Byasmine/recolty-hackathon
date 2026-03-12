import {
    Facebook,
    Github,
    Instagram,
    Mail,
    MapPin,
    Phone,
    Twitter,
    Leaf,
    Linkedin
} from 'lucide-react';
import { Link } from 'react-router-dom';

const data = {
    social: {
        facebook: '#',
        instagram: '#',
        twitter: '#',
        linkedin: '#',
        github: '#'
    },
    solutions: [
        { text: 'Gestion de Stock', href: '#' },
        { text: 'Suivi des Cultures', href: '#' },
        { text: 'Analyse de Sol', href: '#' },
        { text: 'Marché Agricole', href: '#' },
    ],
    company: [
        { text: 'À propos', href: '/about' },
        { text: 'Équipe', href: '#' },
        { text: 'Carrières', href: '#' },
        { text: 'Blog', href: '#' },
    ],
    support: [
        { text: 'FAQs', href: '#' },
        { text: 'Support Technique', href: '#' },
        { text: 'Contact', href: '/contact' },
        { text: 'Live Chat', href: '#', hasIndicator: true },
    ],
    contact: {
        email: 'contact@recolty.com',
        phone: '+216 71 000 000',
        address: 'Tunis, Tunisie',
    },
    brand: {
        name: 'Recolty',
        description:
            'Digitaliser et optimiser l\'agriculture en fournissant aux exploitants des outils intelligents pour gérer chaque aspect de leur activité.',
    },
};

const socialLinks = [
    { icon: Facebook, label: 'Facebook', href: data.social.facebook },
    { icon: Instagram, label: 'Instagram', href: data.social.instagram },
    { icon: Twitter, label: 'Twitter', href: data.social.twitter },
    { icon: Linkedin, label: 'LinkedIn', href: data.social.linkedin },
    { icon: Github, label: 'GitHub', href: data.social.github },
];

const contactInfo = [
    { icon: Mail, text: data.contact.email },
    { icon: Phone, text: data.contact.phone },
    { icon: MapPin, text: data.contact.address, isAddress: true },
];

export default function Footer() {
    return (
        <footer className="bg-slate-50 border-t border-slate-200 mt-16 w-full">
            <div className="mx-auto max-w-7xl px-4 pt-16 pb-6 sm:px-6 lg:px-8 lg:pt-24">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                    <div>
                        <div className="flex justify-center gap-2 sm:justify-start items-center">
                            <div className="bg-brand text-white p-2 rounded-xl shadow-brand/20 shadow-lg">
                                <Leaf size={24} />
                            </div>
                            <span className="text-2xl font-bold text-slate-800">
                                {data.brand.name}
                            </span>
                        </div>

                        <p className="text-slate-500 mt-6 max-w-md text-center leading-relaxed sm:max-w-xs sm:text-left">
                            {data.brand.description}
                        </p>

                        <ul className="mt-8 flex justify-center gap-6 sm:justify-start md:gap-8">
                            {socialLinks.map(({ icon: Icon, label, href }) => (
                                <li key={label}>
                                    <a
                                        href={href}
                                        className="text-slate-400 hover:text-brand transition-colors"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <span className="sr-only">{label}</span>
                                        <Icon size={24} />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:col-span-2 lg:grid-cols-3">
                        <div className="text-center sm:text-left">
                            <p className="text-lg font-bold text-slate-800">Solutions</p>
                            <ul className="mt-8 space-y-4 text-sm">
                                {data.solutions.map(({ text, href }) => (
                                    <li key={text}>
                                        <Link
                                            className="text-slate-500 hover:text-brand transition-colors"
                                            to={href}
                                        >
                                            {text}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="text-center sm:text-left">
                            <p className="text-lg font-bold text-slate-800">Entreprise</p>
                            <ul className="mt-8 space-y-4 text-sm">
                                {data.company.map(({ text, href }) => (
                                    <li key={text}>
                                        <Link
                                            className="text-slate-500 hover:text-brand transition-colors"
                                            to={href}
                                        >
                                            {text}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="text-center sm:text-left">
                            <p className="text-lg font-bold text-slate-800">Contact</p>
                            <ul className="mt-8 space-y-4 text-sm">
                                {contactInfo.map(({ icon: Icon, text, isAddress }) => (
                                    <li key={text} className="flex items-center justify-center gap-2 sm:justify-start">
                                        <Icon size={18} className="text-brand shrink-0" />
                                        {isAddress ? (
                                            <address className="text-slate-500 not-italic">
                                                {text}
                                            </address>
                                        ) : (
                                            <span className="text-slate-500">
                                                {text}
                                            </span>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="mt-12 border-t border-slate-200 pt-6">
                    <div className="text-center sm:flex sm:justify-between sm:text-left">
                        <p className="text-sm text-slate-500">
                            <span className="block sm:inline">Tous droits réservés.</span>
                        </p>

                        <p className="text-slate-500 mt-4 text-sm transition sm:order-first sm:mt-0">
                            &copy; {new Date().getFullYear()} {data.brand.name}
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}

