import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

export const SparklesCore = ({
    id,
    background,
    minSize,
    maxSize,
    particleDensity,
    className,
    particleColor,
}) => {
    const particles = useMemo(() => {
        return Array.from({ length: particleDensity / 10 }).map((_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * (maxSize - minSize) + minSize,
            duration: Math.random() * 2 + 1,
            delay: Math.random() * 2,
        }));
    }, [particleDensity, maxSize, minSize]);

    return (
        <div className={className} style={{ background }}>
            {particles.map((particle) => (
                <motion.div
                    key={particle.id}
                    className="absolute rounded-full"
                    style={{
                        left: `${particle.x}%`,
                        top: `${particle.y}%`,
                        width: particle.size,
                        height: particle.size,
                        backgroundColor: particleColor,
                    }}
                    animate={{
                        opacity: [0, 1, 0],
                        scale: [0, 1, 0],
                    }}
                    transition={{
                        duration: particle.duration,
                        repeat: Infinity,
                        delay: particle.delay,
                        ease: "easeInOut",
                    }}
                />
            ))}
        </div>
    );
};
