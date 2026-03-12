import { Leaf, Shield, Globe2 } from 'lucide-react';
import PageBanner from '../../components/common/PageBanner';
import Team from '../../components/sections/Team';

export default function About() {
    return (
        <div className="bg-white min-h-screen">
            <PageBanner
                title="À propos de Recolty"
                description="Notre mission est de digitaliser et d'optimiser l'agriculture en fournissant aux exploitants des outils intelligents pour gérer chaque aspect de leur activité."
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid md:grid-cols-3 gap-8 mt-12">
                    <div className="bg-white p-8 rounded-[2rem] text-center shadow-sm border border-slate-100 transition-all hover:shadow-md">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-brand/10 text-brand mb-6">
                            <Leaf size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-3">Éco-responsable</h3>
                        <p className="text-slate-600">Nous aidons à optimiser l'irrigation et la fertilisation pour une agriculture plus durable.</p>
                    </div>
                    <div className="bg-white p-8 rounded-[2rem] text-center shadow-sm border border-slate-100 transition-all hover:shadow-md">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-50 text-blue-500 mb-6">
                            <Shield size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-3">Données sécurisées</h3>
                        <p className="text-slate-600">Vos données agricoles, financières et personnelles sont chiffrées et protégées.</p>
                    </div>
                    <div className="bg-white p-8 rounded-[2rem] text-center shadow-sm border border-slate-100 transition-all hover:shadow-md">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-purple-50 text-purple-500 mb-6">
                            <Globe2 size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-3">Accessible partout</h3>
                        <p className="text-slate-600">Que vous soyez au bureau ou dans le tracteur, Recolty vous accompagne partout.</p>
                    </div>
                </div>
            </div>

            {/* Team Section */}
            <Team />
        </div>
    );
}
