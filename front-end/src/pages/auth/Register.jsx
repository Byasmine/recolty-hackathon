import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Leaf, User, Mail, Lock, Phone, Globe, Map, MapPin } from 'lucide-react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import PageBanner from '../../components/common/PageBanner';

const tunisiaLocations = {
    "Ariana": ["Ariana Ville", "Ettadhamen", "La Soukra", "Mnihla", "Raoued"],
    "Béja": ["Béja Nord", "Béja Sud", "Medjez el-Bab", "Testour"],
    "Ben Arous": ["Ben Arous", "El Mourouj", "Ezzahra", "Radès", "Hammam Lif"],
    "Bizerte": ["Bizerte Nord", "Bizerte Sud", "Menzel Bourguiba", "Mateur", "Ras Jebel"],
    "Gabès": ["Gabès Médina", "Gabès Ouest", "Gabès Sud", "Mareth"],
    "Gafsa": ["Gafsa Nord", "Gafsa Sud", "Metlaoui", "Redeyef"],
    "Jendouba": ["Jendouba Ville", "Tabarka", "Aïn Draham"],
    "Kairouan": ["Kairouan Nord", "Kairouan Sud", "Bou Hajla"],
    "Kasserine": ["Kasserine Nord", "Sbeïtla", "Thala"],
    "Kébili": ["Kébili Ville", "Douz"],
    "Le Kef": ["Le Kef Ville", "Dahmani"],
    "Mahdia": ["Mahdia Ville", "El Jem", "Ksour Essef"],
    "Manouba": ["Manouba Ville", "Denden", "Douar Hicher"],
    "Médenine": ["Médenine Ville", "Zarzis", "Houmt Souk", "Midoun"],
    "Monastir": ["Monastir Ville", "Moknine", "Ksar Hellal"],
    "Nabeul": ["Nabeul Ville", "Hammamet", "Korba", "Soliman", "Menzel Temime"],
    "Sfax": ["Sfax Médina", "Sfax Ouest", "Sfax Sud", "Sakiet Ezzit", "Sakiet Eddaier"],
    "Sidi Bouzid": ["Sidi Bouzid Ville", "Regueb"],
    "Siliana": ["Siliana Ville", "Makthar"],
    "Sousse": ["Sousse Ville", "Hammam Sousse", "Akouda", "M'saken", "Kalaâ Kebira"],
    "Tataouine": ["Tataouine Ville", "Ghomrassen"],
    "Tozeur": ["Tozeur Ville", "Nefta"],
    "Tunis": ["Tunis Médina", "Le Bardo", "La Marsa", "Carthage", "La Goulette", "Sidi Bou Saïd"],
    "Zaghouan": ["Zaghouan Ville", "El Fahs"]
};

export default function Register() {
    const navigate = useNavigate();
    const [selectedGov, setSelectedGov] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        navigate('/dashboard');
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Header />
            <PageBanner
                title="Créer un compte"
                description="Rejoignez la plateforme Recolty pour moderniser votre gestion agricole"
            />

            <div className="flex-grow flex flex-col justify-center py-12 sm:px-6 lg:px-8">
                <div className="sm:mx-auto sm:w-full sm:max-w-md text-center mb-8 px-4">
                    <p className="mt-2 text-sm text-slate-600">
                        Vous avez déjà un compte ?{' '}
                        <Link to="/login" className="font-medium text-brand hover:text-brand-dark">
                            Connectez-vous ici
                        </Link>
                    </p>
                </div>

                <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                    <div className="bg-white py-8 px-4 shadow-sm sm:rounded-3xl sm:px-10 border border-slate-100">
                        <form className="space-y-5" onSubmit={handleSubmit}>
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-slate-700">Nom complet</label>
                                <div className="mt-1 relative rounded-xl shadow-sm">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <User className="h-5 w-5 text-slate-400" />
                                    </div>
                                    <input id="name" type="text" required className="focus:ring-brand focus:border-brand block w-full pl-10 sm:text-sm border-slate-300 rounded-xl py-3 px-4 bg-slate-50 border outline-none" placeholder="Jean Dupont" />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-slate-700">Email</label>
                                <div className="mt-1 relative rounded-xl shadow-sm">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Mail className="h-5 w-5 text-slate-400" />
                                    </div>
                                    <input id="email" type="email" required className="focus:ring-brand focus:border-brand block w-full pl-10 sm:text-sm border-slate-300 rounded-xl py-3 px-4 bg-slate-50 border outline-none" placeholder="nom@exemple.com" />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="phone" className="block text-sm font-medium text-slate-700">Téléphone</label>
                                <div className="mt-1 relative rounded-xl shadow-sm">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Phone className="h-5 w-5 text-slate-400" />
                                    </div>
                                    <input id="phone" type="tel" className="focus:ring-brand focus:border-brand block w-full pl-10 sm:text-sm border-slate-300 rounded-xl py-3 px-4 bg-slate-50 border outline-none" placeholder="+33 6 12 34 56 78" />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="region" className="block text-sm font-medium text-slate-700">Région</label>
                                <div className="mt-1 relative rounded-xl shadow-sm">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Globe className="h-5 w-5 text-slate-400" />
                                    </div>
                                    <select id="region" required defaultValue="" className="block w-full pl-10 sm:text-sm border-slate-300 rounded-xl py-3 px-4 bg-slate-50 border outline-none focus:ring-brand focus:border-brand">
                                        <option value="" disabled>Sélectionner une région</option>
                                        <option value="nord">Nord</option>
                                        <option value="centre">Centre</option>
                                        <option value="sud">Sud</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="gov" className="block text-sm font-medium text-slate-700">Gouvernorat</label>
                                    <div className="mt-1 relative rounded-xl shadow-sm">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <Map className="h-5 w-5 text-slate-400" />
                                        </div>
                                        <select
                                            id="gov"
                                            required
                                            value={selectedGov}
                                            onChange={(e) => setSelectedGov(e.target.value)}
                                            className="block w-full pl-10 sm:text-sm border-slate-300 rounded-xl py-3 px-4 bg-slate-50 border outline-none focus:ring-brand focus:border-brand"
                                        >
                                            <option value="" disabled>Gouvernorat</option>
                                            {Object.keys(tunisiaLocations).map(gov => (
                                                <option key={gov} value={gov}>{gov}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="city" className="block text-sm font-medium text-slate-700">Ville</label>
                                    <div className="mt-1 relative rounded-xl shadow-sm">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <MapPin className="h-5 w-5 text-slate-400" />
                                        </div>
                                        <select
                                            id="city"
                                            required
                                            disabled={!selectedGov}
                                            className="block w-full pl-10 sm:text-sm border-slate-300 rounded-xl py-3 px-4 bg-slate-50 border outline-none focus:ring-brand focus:border-brand"
                                        >
                                            <option value="" disabled selected>Ville</option>
                                            {selectedGov && tunisiaLocations[selectedGov].map(city => (
                                                <option key={city} value={city}>{city}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label htmlFor="role" className="block text-sm font-medium text-slate-700">Je suis un(e)</label>
                                <div className="mt-1">
                                    <select id="role" className="block w-full sm:text-sm border-slate-300 rounded-xl py-3 px-4 bg-slate-50 border outline-none focus:ring-brand focus:border-brand">
                                        <option value="farmer">Agriculteur</option>
                                        <option value="company">Entreprise agricole</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-slate-700">Mot de passe</label>
                                <div className="mt-1 relative rounded-xl shadow-sm">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-slate-400" />
                                    </div>
                                    <input id="password" type="password" required className="focus:ring-brand focus:border-brand block w-full pl-10 sm:text-sm border-slate-300 rounded-xl py-3 px-4 bg-slate-50 border outline-none" placeholder="••••••••" />
                                </div>
                            </div>

                            <div className="pt-2">
                                <button type="submit" className="w-full btn-primary py-3">
                                    S'inscrire
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
}
