import React from 'react';
import { motion } from 'framer-motion';

export default function Globe({ scale = 1, baseColor = [0.06, 0.72, 0.51], glowColor = [0.1, 0.8, 0.6] }) {
    // Convert [R, G, B] to CSS color string
    const toRgb = (color) => `rgb(${color[0] * 255}, ${color[1] * 255}, ${color[2] * 255})`;

    return (
        <div className="relative flex items-center justify-center overflow-visible" style={{ transform: `scale(${scale})` }}>
            {/* Outer Glow */}
            <div
                className="absolute w-64 h-64 rounded-full opacity-30 blur-3xl animate-pulse"
                style={{ backgroundColor: toRgb(glowColor) }}
            />

            {/* Globe Sphere */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="relative w-48 h-48 rounded-full border-2 overflow-hidden shadow-2xl"
                style={{
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    borderColor: toRgb(baseColor),
                    boxShadow: `inset 0 0 40px ${toRgb(baseColor)}44`
                }}
            >
                {/* Abstract Continents (SVG Patterns) */}
                <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full opacity-40">
                    <path
                        d="M30,80 Q50,70 70,85 T110,75 T150,90 T180,80 L200,80 L200,120 L0,120 Z"
                        fill={toRgb(baseColor)}
                    />
                    <path
                        d="M50,40 Q80,30 110,45 T160,35 L160,60 L50,60 Z"
                        fill={toRgb(baseColor)}
                    />
                    <circle cx="150" cy="150" r="20" fill={toRgb(baseColor)} />
                    <circle cx="40" cy="140" r="15" fill={toRgb(baseColor)} />
                </svg>

                {/* Grid Lines */}
                <div className="absolute inset-0 w-full h-full opacity-20 pointer-events-none">
                    <div className="absolute inset-0 border-t border-white/20 top-1/2"></div>
                    <div className="absolute inset-0 border-l border-white/20 left-1/2"></div>
                    <div className="absolute inset-0 border rounded-full border-white/10 scale-75"></div>
                    <div className="absolute inset-0 border rounded-full border-white/10 scale-50"></div>
                </div>
            </motion.div>

            {/* Atmospheric Ring */}
            <div
                className="absolute w-[200px] h-[200px] rounded-full border border-white/5 shadow-xl"
                style={{ boxShadow: `0 0 20px ${toRgb(glowColor)}22` }}
            />
        </div>
    );
}
