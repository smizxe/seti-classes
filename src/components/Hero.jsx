import React from 'react';


const Hero = () => {


    return (
        <header className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-12 overflow-hidden">
            {/* Decorative Text Behind */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center z-0 opacity-[0.03] select-none pointer-events-none">
                <span className="text-[20vw] leading-none font-bold text-[#1F3B2E]">SETI</span>
            </div>

            <div className="relative z-10 text-center max-w-6xl mx-auto px-6 flex flex-col items-center">

                {/* Badge */}
                <div className="animate-float mb-8" data-aos="fade-up" data-aos-delay="200">
                    <div className="bg-[#222222] text-[#F4F1EA] pl-6 pr-2 py-1.5 rounded-full border-2 border-[#222222] shadow-[4px_4px_0px_0px_#1F3B2E] font-bold text-sm tracking-wide uppercase transform -rotate-2 inline-flex items-center gap-4">
                        Academic Enrichment
                        <span className="bg-[#C2A75E] text-[#222222] px-3 py-1 rounded-full text-xs font-black">INTERNATIONAL</span>
                    </div>
                </div>

                {/* Main Title */}
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-[#222222] leading-[1.1] mb-6 relative group cursor-default" data-aos="fade-up" data-aos-delay="400">
                    Preparing Young Minds
                    <br />
                    <span className="font-serif italic text-[#1F3B2E] relative inline-block">
                        for a Global Future
                        <iconify-icon icon="solar:global-bold" className="absolute -top-6 -right-12 text-[#C2A75E] text-5xl md:text-6xl -z-10 rotate-12 animate-bounce" width="1em"></iconify-icon>
                    </span>
                </h1>

                {/* Subtitle */}
                <div className="mt-6 mb-12 relative" data-aos="fade-up" data-aos-delay="600">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#C2A75E] to-transparent h-[1px] top-1/2 -z-10 opacity-50"></div>
                    <div className="bg-[#F4F1EA] px-6 inline-block relative max-w-3xl">
                        <p className="text-xl md:text-2xl font-medium tracking-tight text-[#222222]/80">
                            Structured summer and academic programmes designed to develop confidence, intellectual curiosity, and global awareness in students aged 10–18.
                        </p>
                    </div>
                </div>

                {/* Trust Indicators */}
                <div className="flex flex-wrap justify-center gap-6 mb-10" data-aos="fade-up" data-aos-delay="700">
                    <span className="flex items-center gap-2 text-[#222222]/70 font-medium text-sm border border-[#C2A75E]/30 px-3 py-1.5 rounded-full bg-[#FFFFFF]/50">
                        <iconify-icon icon="solar:star-bold" className="text-[#C2A75E]"></iconify-icon> Personalised Academic Pathways
                    </span>
                    <span className="flex items-center gap-2 text-[#222222]/70 font-medium text-sm border border-[#C2A75E]/30 px-3 py-1.5 rounded-full bg-[#FFFFFF]/50">
                        <iconify-icon icon="solar:diploma-verified-bold" className="text-[#C2A75E]"></iconify-icon> Experienced Educators
                    </span>
                    <span className="flex items-center gap-2 text-[#222222]/70 font-medium text-sm border border-[#C2A75E]/30 px-3 py-1.5 rounded-full bg-[#FFFFFF]/50">
                        <iconify-icon icon="solar:shield-check-bold" className="text-[#C2A75E]"></iconify-icon> Safe & Structured Environment
                    </span>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-6 justify-center items-center relative z-20" data-aos="fade-up" data-aos-delay="800">
                    <a href="#booking" className="bg-[#1F3B2E] text-[#C2A75E] px-8 py-4 rounded-full text-xl font-bold hard-shadow hard-shadow-hover transition-all flex items-center gap-3 group">
                        Book a Consultation
                        <iconify-icon icon="solar:arrow-right-up-bold-duotone" className="text-[#C2A75E] group-hover:rotate-45 transition-transform duration-500" width="24"></iconify-icon>
                    </a>
                    <a href="#experiences" className="bg-[#F4F1EA] text-[#222222] border-2 border-[#1F3B2E] px-8 py-4 rounded-full text-xl font-bold hover:bg-[#1F3B2E] hover:text-[#C2A75E] transition-all flex items-center gap-3">
                        Explore Programmes
                    </a>
                </div>
            </div>

            {/* Floating Cards Decoration */}
            <div className="absolute bottom-20 left-10 md:left-20 animate-float hidden lg:block z-20" data-aos="fade-right" data-aos-delay="1000">
                <div className="bg-[#FFFFFF] p-2 pb-6 rounded-lg hard-shadow-sm rotate-[-6deg] w-48">
                    <div className="bg-[#1F3B2E] h-40 rounded mb-2 flex items-center justify-center overflow-hidden relative">
                        <img src="/images/hero_academic.png" className="w-full h-full object-cover grayscale mix-blend-luminosity hover:mix-blend-normal transition-all duration-500" alt="Students learning" />
                    </div>
                    <div className="font-serif italic text-center text-sm font-bold text-[#222222]">Academic Excellence</div>
                </div>
            </div>
            <div className="absolute top-40 right-10 md:right-20 animate-float-delayed hidden lg:block z-20" data-aos="fade-left" data-aos-delay="1200">
                <div className="bg-[#FFFFFF] p-2 pb-6 rounded-lg hard-shadow-sm rotate-[12deg] w-40">
                    <div className="bg-[#C2A75E] h-28 rounded mb-2 flex items-center justify-center">
                        <iconify-icon icon="solar:branching-paths-up-bold" className="text-[#F4F1EA] text-5xl"></iconify-icon>
                    </div>
                    <div className="font-serif italic text-center text-sm font-bold text-[#222222]">Structured Pathways</div>
                </div>
            </div>

            {/* Background Stickers */}
            <div className="absolute top-[15%] left-[5%] text-[#C2A75E] animate-spin-slow opacity-60 z-0 pointer-events-none">
                <iconify-icon icon="solar:book-bookmark-bold" width="80"></iconify-icon>
            </div>
            <div className="absolute top-[60%] right-[5%] text-[#C2A75E] animate-float opacity-60 rotate-12 z-0 pointer-events-none">
                <iconify-icon icon="solar:star-fall-bold" width="120"></iconify-icon>
            </div>
            <div className="absolute bottom-[20%] left-[15%] text-[#1F3B2E] animate-float-delayed opacity-30 z-0 pointer-events-none">
                <iconify-icon icon="solar:leaf-bold" width="100"></iconify-icon>
            </div>

        </header>
    );
};

export default Hero;
