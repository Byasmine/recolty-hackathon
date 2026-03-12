import { Leaf, Shield, Globe2 } from 'lucide-react';

export default function About() {
    return (
        <div className="bg-slate-50 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h1 className="text-4xl font-extrabold text-slate-900 mb-4">À propos de Recolty</h1>
                    <p className="text-xl text-slate-600">
                        Notre mission est de digitaliser et d'optimiser l'agriculture en fournissant aux exploitants des outils intelligents pour gérer chaque aspect de leur activité.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 mt-12">
                    <div className="bg-white p-8 rounded-3xl text-center shadow-sm border border-slate-100">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-brand/10 text-brand mb-6">
                            <Leaf size={32} />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Éco-responsable</h3>
                        <p className="text-slate-600">Nous aidons à optimiser l'irrigation et la fertilisation pour une agriculture plus durable.</p>
                    </div>
                    <div className="bg-white p-8 rounded-3xl text-center shadow-sm border border-slate-100">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-50 text-blue-500 mb-6">
                            <Shield size={32} />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Données sécurisées</h3>
                        <p className="text-slate-600">Vos données agricoles, financières et personnelles sont chiffrées et protégées.</p>
                    </div>
                    <div className="bg-white p-8 rounded-3xl text-center shadow-sm border border-slate-100">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-purple-50 text-purple-500 mb-6">
                            <Globe2 size={32} />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Accessible partout</h3>
                        <p className="text-slate-600">Que vous soyez au bureau ou dans le tracteur, Recolty vous accompagne partout.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
