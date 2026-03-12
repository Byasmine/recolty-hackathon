import React, { useEffect } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { cn } from '../../lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/Avatar';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const defaultTestimonials = [
    {
        text: "Recolty a totalement transformé ma façon de gérer mes récoltes. Le suivi par parcelle est devenu indispensable pour mon exploitation.",
        imageSrc: 'https://i.pravatar.cc/150?u=1',
        name: 'Ahmed Mansour',
        username: '@ahmed_agri',
        role: 'Producteur de Blé',
    },
    {
        text: "L'interface est d'une fluidité incroyable. Je peux suivre mes équipes directement depuis mon smartphone, même en plein champ.",
        imageSrc: 'https://i.pravatar.cc/150?u=2',
        name: 'Sami Ben Ali',
        username: '@samib',
        role: 'Viticulteur',
    },
    {
        text: "Grâce aux analyses de Recolty, nous avons optimisé notre consommation d'eau de 20%. C'est un gain énorme.",
        imageSrc: 'https://i.pravatar.cc/150?u=3',
        name: 'Leila Trabelsi',
        username: '@leila.bio',
        role: 'Maraîchère Bio',
    },
    {
        text: "La gestion des salaires et des présences me prenait des heures. Maintenant, tout est réglé en quelques clics.",
        imageSrc: 'https://i.pravatar.cc/150?u=4',
        name: 'Mourad Gharbi',
        username: '@mourad_g',
        role: 'Chef d\'Entreprise Agricole',
    },
    {
        text: "Une plateforme moderne qui comprend enfin les vrais besoins des agriculteurs tunisiens. Bravo à l'équipe !",
        imageSrc: 'https://i.pravatar.cc/150?u=5',
        name: 'Salma Fakhfakh',
        username: '@salma_f',
        role: 'Oléicultrice',
    },
];

export default function Testimonials({
    testimonials = defaultTestimonials,
    title = 'Ce que disent nos utilisateurs',
    subtitle = 'De la gestion simplifiée aux analyses puissantes, Recolty est devenu l\'outil essentiel des agriculteurs modernes.',
    autoplaySpeed = 4000,
    className,
}) {
    const [emblaRef, emblaApi] = useEmblaCarousel({
        loop: true,
        align: 'center',
        containScroll: 'trimSnaps',
        dragFree: true,
    });

    useEffect(() => {
        if (!emblaApi) return;

        const autoplay = setInterval(() => {
            emblaApi.scrollNext();
        }, autoplaySpeed);

        return () => {
            clearInterval(autoplay);
        };
    }, [emblaApi, autoplaySpeed]);

    const allTestimonials = [...testimonials, ...testimonials];

    return (
        <section
            className={cn('relative overflow-hidden py-16 md:py-24 bg-white', className)}
        >
            <div className="absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.1),transparent_60%)]" />
                <div className="bg-brand/5 absolute top-1/4 left-1/4 h-64 w-64 rounded-full blur-3xl opacity-50" />
                <div className="bg-brand/10 absolute right-1/4 bottom-1/4 h-80 w-80 rounded-full blur-3xl opacity-50" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="relative mb-12 text-center md:mb-16"
                >
                    <h2 className="text-3xl font-bold text-slate-900 md:text-5xl lg:text-6xl mb-4">
                        {title}
                    </h2>

                    <motion.p
                        className="text-slate-600 mx-auto max-w-2xl text-base md:text-lg"
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        viewport={{ once: true }}
                    >
                        {subtitle}
                    </motion.p>
                </motion.div>

                {/* Carousel */}
                <div className="overflow-hidden cursor-grab active:cursor-grabbing" ref={emblaRef}>
                    <div className="flex">
                        {allTestimonials.map((testimonial, index) => (
                            <div
                                key={`${testimonial.name}-${index}`}
                                className="flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.33%] px-4"
                            >
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.5, delay: (index % 5) * 0.1 }}
                                    viewport={{ once: true }}
                                    className="border border-slate-100 h-full w-full rounded-3xl bg-white p-8 shadow-sm relative z-10 flex flex-col"
                                >
                                    <div className="absolute -z-10 top-0 left-0 w-full h-full bg-gradient-to-b from-brand/5 to-transparent rounded-3xl opacity-50" />

                                    <div className="text-brand mb-6">
                                        <Quote className="h-10 w-10 opacity-20" />
                                    </div>

                                    <p className="text-slate-700 relative mb-8 text-base leading-relaxed flex-grow italic">
                                        "{testimonial.text}"
                                    </p>

                                    <div className="mt-auto flex items-center gap-3 border-t border-slate-100 pt-6">
                                        <Avatar className="h-12 w-12 border border-slate-200">
                                            <AvatarImage
                                                src={testimonial.imageSrc}
                                                alt={testimonial.name}
                                            />
                                            <AvatarFallback className="bg-brand/10 text-brand">
                                                {testimonial.name.charAt(0)}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className="flex flex-col">
                                            <h4 className="text-slate-900 font-bold">
                                                {testimonial.name}
                                            </h4>
                                            <div className="flex items-center gap-2">
                                                <p className="text-brand text-sm font-medium">
                                                    {testimonial.username}
                                                </p>
                                                {testimonial.role && (
                                                    <>
                                                        <span className="text-slate-300">•</span>
                                                        <p className="text-slate-500 text-sm">
                                                            {testimonial.role}
                                                        </p>
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
