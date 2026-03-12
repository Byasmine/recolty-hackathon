import React from 'react';
import { Linkedin, Github, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const defaultTeamMembers = [
    {
        id: 1,
        name: 'Sami Mansour',
        role: 'Fondateur & CEO',
        image: 'https://img.freepik.com/premium-photo/png-headset-headphones-portrait-glasses_53876-855224.jpg?ga=GA1.1.1818589012.1736774497&semt=ais_hybrid',
        socialMedia: {
            linkedin: '#',
            github: '#',
        },
    },
    {
        id: 2,
        name: 'Yassine Ben Ali',
        role: 'Co-fondateur & CTO',
        image: 'https://img.freepik.com/premium-photo/png-cartoon-portrait-glasses-white-background_53876-905385.jpg?ga=GA1.1.1818589012.1736774497&semt=ais_hybrid',
        socialMedia: {
            linkedin: '#',
            github: '#',
        },
    },
    {
        id: 3,
        name: 'Leila Gharbi',
        role: 'Responsable Opérations',
        image: 'https://img.freepik.com/premium-psd/3d-avatar-character_975163-690.jpg?ga=GA1.1.1818589012.1736774497&semt=ais_hybrid',
        socialMedia: {
            linkedin: '#',
            github: '#',
        },
    },
    {
        id: 4,
        name: 'Khalil Trabelsi',
        role: 'Ingénieur Agronome IA',
        image: 'https://img.freepik.com/premium-photo/png-headset-headphones-portrait-cartoon_53876-762197.jpg?ga=GA1.1.1818589012.1736774497&semt=ais_hybrid',
        socialMedia: {
            linkedin: '#',
            github: '#',
        },
    },
    {
        id: 5,
        name: 'Amine Fakhfakh',
        role: 'Développeur Backend',
        image: 'https://img.freepik.com/free-psd/3d-rendering-avatar_23-2150833554.jpg?ga=GA1.1.1818589012.1736774497&semt=ais_hybrid',
        socialMedia: {
            linkedin: '#',
            github: '#',
        },
    },
    {
        id: 6,
        name: 'Salma Ben Amor',
        role: 'Ingénieur Systèmes',
        image: 'https://img.freepik.com/premium-photo/png-cartoon-female-adult-doll_53876-747120.jpg?ga=GA1.1.1818589012.1736774497&semt=ais_hybrid',
        socialMedia: {
            linkedin: '#',
            github: '#',
        },
    },
    {
        id: 7,
        name: 'Zied Hammami',
        role: 'Développeur Frontend',
        image: 'https://img.freepik.com/free-psd/3d-rendering-avatar_23-2150833578.jpg?ga=GA1.1.1818589012.1736774497&semt=ais_hybrid',
        socialMedia: {
            linkedin: '#',
            github: '#',
        },
    },
    {
        id: 8,
        name: 'Omar Dridi',
        role: 'Expert SRE',
        image: 'https://img.freepik.com/free-photo/3d-portrait-businessman_23-2150793883.jpg?ga=GA1.1.1818589012.1736774497&semt=ais_hybrid',
        socialMedia: {
            linkedin: '#',
            github: '#',
        },
    },
];

export default function Team({
    teamMembers = defaultTeamMembers,
    headline = 'UNE ÉQUIPE D\'EXPERTS',
    subheadline = 'DÉDIÉE À VOTRE RÉUSSITE',
    description1 = 'Recolty est né d\'une volonté de simplifier le quotidien des agriculteurs. Ce qui n\'était qu\'un projet pour aider nos proches est devenu une plateforme complète.',
    description2 = 'Aujourd\'hui, nous fournissons des outils avancés pour que chaque exploitant puisse gérer son domaine avec la précision d\'un expert technologique. Notre mission : éliminer vos maux de tête administratifs.',
}) {
    return (
        <section className="w-full bg-slate-50 py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-20 flex flex-col gap-12 lg:flex-row items-start">
                    <div className="lg:w-1/2">
                        <div className="mb-6 flex items-center gap-2">
                            <span className="text-brand"><Star size={20} fill="currentColor" /></span>
                            <div className="flex gap-1 overflow-hidden rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold tracking-widest text-slate-500 uppercase">
                                <span>QUI</span>
                                <span className="text-slate-300">•</span>
                                <span>NOUS</span>
                                <span className="text-slate-300">•</span>
                                <span>SOMMES</span>
                            </div>
                        </div>
                        <h2 className="mb-6 text-4xl font-extrabold text-slate-900 md:text-5xl lg:text-6xl tracking-tight leading-none">
                            {headline} <br />
                            <span className="text-brand">{subheadline}</span>
                        </h2>
                    </div>
                    <div className="lg:w-1/2 lg:pt-14">
                        <p className="mb-6 text-slate-600 text-lg leading-relaxed">{description1}</p>
                        <p className="text-slate-600 text-lg leading-relaxed">{description2}</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {teamMembers.slice(0, 4).map((member) => (
                        <div
                            key={member.id}
                            className={`group flex flex-col items-center text-center p-8 rounded-[2.5rem] transition-all duration-300 border ${member.id === 4
                                    ? 'bg-brand text-white border-brand shadow-xl shadow-brand/20 scale-105'
                                    : 'bg-white text-slate-900 border-slate-100 hover:shadow-lg hover:border-brand/10'
                                }`}
                        >
                            <div className="relative mb-6 h-48 w-48 overflow-hidden rounded-full border-4 border-white/20 shadow-inner">
                                <img
                                    src={member.image || 'https://i.pravatar.cc/300'}
                                    alt={member.name}
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>
                            <div
                                className={`mb-3 inline-block rounded-full px-5 py-1.5 text-xs font-bold uppercase tracking-widest ${member.id === 4 ? 'bg-white text-brand' : 'bg-slate-50 text-slate-500 group-hover:bg-brand/10 group-hover:text-brand'
                                    }`}
                            >
                                {member.name}
                            </div>
                            <p className={`font-medium ${member.id === 4 ? 'text-white/80' : 'text-slate-400'}`}>
                                {member.role}
                            </p>

                            {member.id === 4 && (
                                <p className="mt-6 text-sm italic font-medium leading-relaxed text-white/90">
                                    "L'innovation agricole n'est pas une option, c'est l'avenir."
                                </p>
                            )}

                            <div className="mt-6 flex gap-3">
                                <a href={member.socialMedia?.linkedin} className={`p-2 rounded-full transition-colors ${member.id === 4 ? 'bg-white/20 hover:bg-white text-white hover:text-brand' : 'bg-slate-50 hover:bg-brand text-slate-400 hover:text-white'}`}>
                                    <Linkedin size={18} />
                                </a>
                                <a href={member.socialMedia?.github} className={`p-2 rounded-full transition-colors ${member.id === 4 ? 'bg-white/20 hover:bg-white text-white hover:text-brand' : 'bg-slate-50 hover:bg-brand text-slate-400 hover:text-white'}`}>
                                    <Github size={18} />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {teamMembers.slice(4).map((member) => (
                        <div key={member.id} className="group flex flex-col items-center text-center p-8 rounded-[2.5rem] bg-white text-slate-900 border border-slate-100 shadow-sm transition-all duration-300 hover:shadow-lg hover:border-brand/10">
                            <div className="relative mb-6 h-40 w-40 overflow-hidden rounded-full border-2 border-slate-50 shadow-inner transition-transform duration-500 group-hover:scale-105">
                                <img
                                    src={member.image || 'https://i.pravatar.cc/300'}
                                    alt={member.name}
                                    className="h-full w-full object-cover"
                                />
                            </div>
                            <div className="mb-2 inline-block rounded-full bg-slate-50 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-slate-500 group-hover:bg-brand/10 group-hover:text-brand">
                                {member.name}
                            </div>
                            <p className="text-sm font-medium text-slate-400">{member.role}</p>
                            <div className="mt-4 flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <a href={member.socialMedia?.linkedin} className="text-slate-400 hover:text-brand">
                                    <Linkedin size={18} />
                                </a>
                                <a href={member.socialMedia?.github} className="text-slate-400 hover:text-brand">
                                    <Github size={18} />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
