import { Leaf } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-white border-t border-slate-100 py-12 mt-auto w-full">
            <div className="max-w-7xl mx-auto px-4 text-center text-slate-500">
                <div className="flex justify-center items-center gap-2 mb-4">
                    <Leaf size={20} className="text-brand" />
                    <span className="font-semibold text-slate-700">Recolty</span>
                </div>
                <p>© {new Date().getFullYear()} Recolty. Plateforme Agricole Intelligente.</p>
            </div>
        </footer>
    );
}
