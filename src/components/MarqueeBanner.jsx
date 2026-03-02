import React from 'react';


const MarqueeBanner = () => {
    return (
        <div className="relative py-8 bg-[#1F3B2E] -rotate-1 scale-105 border-y-4 border-[#222222] z-20 overflow-hidden shadow-lg">
            <div className="absolute inset-0 bg-[#000000] opacity-5 mix-blend-overlay pointer-events-none"></div>
            <div className="flex animate-marquee whitespace-nowrap">
                <span className="text-3xl md:text-4xl font-black text-[#F4F1EA] px-8 uppercase flex items-center gap-6">
                    Aged 10-18 <iconify-icon icon="solar:star-bold" className="text-[#C2A75E]"></iconify-icon>
                    Summer Programmes <iconify-icon icon="solar:star-bold" className="text-[#C2A75E]"></iconify-icon>
                    University Preparation <iconify-icon icon="solar:star-bold" className="text-[#F4F1EA]"></iconify-icon>
                    Global Confidence <iconify-icon icon="solar:star-bold" className="text-[#C2A75E]"></iconify-icon>
                </span>
                <span className="text-3xl md:text-4xl font-black text-[#F4F1EA] px-8 uppercase flex items-center gap-6">
                    Aged 10-18 <iconify-icon icon="solar:star-bold" className="text-[#C2A75E]"></iconify-icon>
                    Summer Programmes <iconify-icon icon="solar:star-bold" className="text-[#C2A75E]"></iconify-icon>
                    University Preparation <iconify-icon icon="solar:star-bold" className="text-[#F4F1EA]"></iconify-icon>
                    Global Confidence <iconify-icon icon="solar:star-bold" className="text-[#C2A75E]"></iconify-icon>
                </span>
            </div>
        </div>
    );
};

export default MarqueeBanner;
