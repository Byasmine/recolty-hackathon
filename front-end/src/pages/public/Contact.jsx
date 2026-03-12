import { Mail, Phone, MapPin } from 'lucide-react';
import PageBanner from '../../components/common/PageBanner';

export default function Contact() {
    return (
        <div className="bg-slate-50 min-h-screen">
            <PageBanner
                title="Contactez-nous"
                description="Une question sur notre plateforme ? Envie de déployer Recolty dans votre entreprise ? Notre équipe est là pour vous accompagner."
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

                <div className="grid lg:grid-cols-2 gap-12 bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-8 lg:p-12 bg-brand text-white">
                        <h3 className="text-2xl font-bold mb-6">Informations de contact</h3>
                        <ul className="space-y-6">
                            <li className="flex items-center gap-4">
                                <Mail size={24} className="text-brand-light" />
                                <span>contact@recolty.com</span>
                            </li>
                            <li className="flex items-center gap-4">
                                <Phone size={24} className="text-brand-light" />
                                <span>+33 1 23 45 67 89</span>
                            </li>
                            <li className="flex items-center gap-4">
                                <MapPin size={24} className="text-brand-light" />
                                <span>Paris, France</span>
                            </li>
                        </ul>
                        <div className="mt-12">
                            <p className="text-brand-light italic">"L'innovation rurale au cœur de nos priorités."</p>
                        </div>
                    </div>

                    <div className="p-8 lg:p-12">
                        <form className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Nom complet</label>
                                <input type="text" id="name" className="w-full border-slate-300 rounded-xl py-3 px-4 bg-slate-50 border outline-none focus:ring-brand focus:border-brand" placeholder="Jean Dupont" />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                                <input type="email" id="email" className="w-full border-slate-300 rounded-xl py-3 px-4 bg-slate-50 border outline-none focus:ring-brand focus:border-brand" placeholder="nom@exemple.com" />
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                                <textarea id="message" rows="4" className="w-full border-slate-300 rounded-xl py-3 px-4 bg-slate-50 border outline-none focus:ring-brand focus:border-brand" placeholder="Comment pouvons-nous vous aider ?"></textarea>
                            </div>
                            <button type="button" className="w-full btn-primary py-3">Envoyer le message</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
