import React from 'react';

export default function PageBanner({ title, description, Icon }) {
    return (
        <div className="bg-brand py-16 text-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 opacity-10">
                <svg width="400" height="400" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                    <path fill="#ffffff" d="M45.7,-76.3C58.9,-69.3,68.9,-54.8,77.7,-40.1C86.5,-25.4,94,-10.5,91.8,3.2C89.6,16.8,77.7,29.3,66.6,40.1C55.6,50.9,45.4,60.1,33.1,66.8C20.8,73.4,6.4,77.5,-7.4,76.5C-21.2,75.4,-34.5,69.2,-46.8,61.4C-59.1,53.6,-70.4,44.2,-78.3,31.7C-86.2,19.2,-90.6,3.6,-86.6,-10.1C-82.6,-23.7,-70.1,-35.4,-57.1,-43.3C-44.1,-51.2,-30.5,-55.2,-17.8,-62.4C-5,-69.5,6.8,-79.8,20.8,-82.5C34.8,-85.1,51.1,-80,45.7,-76.3Z" transform="translate(100 100)" />
                </svg>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                {Icon && (
                    <div className="flex justify-center mb-6">
                        <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-sm">
                            <Icon size={40} className="text-white" />
                        </div>
                    </div>
                )}
                <h1 className="text-4xl md:text-5xl font-extrabold mb-4">{title}</h1>
                {description && (
                    <p className="text-xl text-brand-50 max-w-2xl mx-auto text-white/90">
                        {description}
                    </p>
                )}
            </div>
        </div>
    );
}
