import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-[#1F3B2E] text-[#F4F1EA] pt-20 pb-10 px-6 border-t-4 border-[#C2A75E]">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                <div className="col-span-1 md:col-span-2" data-aos="fade-up" data-aos-delay="200">
                    <a href="#" className="text-3xl font-black tracking-tighter text-[#F4F1EA] flex items-center gap-2 mb-6 group w-fit">
                        <span className="w-10 h-10 rounded-lg bg-[#C2A75E] text-[#222222] border-2 border-[#F4F1EA] flex items-center justify-center font-serif italic text-xl group-hover:rotate-12 transition-transform">S</span>
                        SETI Classes
                    </a>
                    <p className="text-[#C2A75E] max-w-sm text-lg font-medium leading-relaxed">
                        Academic Enrichment & International Summer Programmes<br />
                        London • Oxford • Cambridge
                    </p>
                </div>

                <div data-aos="fade-up" data-aos-delay="400">
                    <h4 className="text-[#C2A75E] font-bold mb-6 uppercase tracking-wider text-sm border-b-2 border-[#C2A75E]/30 pb-2 w-fit">
                        Navigation
                    </h4>
                    <ul className="space-y-4 text-[#F4F1EA]/70 font-medium">
                        <li><a href="#about" className="hover:text-[#C2A75E] transition-colors flex items-center gap-2"><iconify-icon icon="solar:arrow-right-linear"></iconify-icon> Our Approach</a></li>
                        <li><a href="#experiences" className="hover:text-[#C2A75E] transition-colors flex items-center gap-2"><iconify-icon icon="solar:arrow-right-linear"></iconify-icon> Programmes</a></li>
                        <li><a href="#booking" className="hover:text-[#C2A75E] transition-colors flex items-center gap-2"><iconify-icon icon="solar:arrow-right-linear"></iconify-icon> Consultation</a></li>
                    </ul>
                </div>

                <div data-aos="fade-up" data-aos-delay="600">
                    <h4 className="text-[#C2A75E] font-bold mb-6 uppercase tracking-wider text-sm border-b-2 border-[#C2A75E]/30 pb-2 w-fit">Socials</h4>
                    <div className="flex gap-4">
                        <a href="#" className="w-12 h-12 rounded-xl bg-[#F4F1EA]/10 border-2 border-[#F4F1EA]/20 flex items-center justify-center hover:bg-[#C2A75E] hover:text-[#222222] hover:border-[#C2A75E] hover:-translate-y-1 transition-all">
                            <iconify-icon icon="logos:linkedin-icon" width="24" style={{ filter: 'grayscale(100%) brightness(200%)' }}></iconify-icon>
                        </a>
                        <a href="#" className="w-12 h-12 rounded-xl bg-[#F4F1EA]/10 border-2 border-[#F4F1EA]/20 flex items-center justify-center hover:bg-[#C2A75E] hover:text-[#222222] hover:border-[#C2A75E] hover:-translate-y-1 transition-all">
                            <iconify-icon icon="logos:facebook" width="24" style={{ filter: 'grayscale(100%) brightness(200%)' }}></iconify-icon>
                        </a>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto pt-8 border-t border-[#F4F1EA]/10 text-center md:text-left flex flex-col md:flex-row justify-between text-[#C2A75E] text-sm font-medium">
                <p>© 2026 SETI Classes. All rights reserved.</p>
                <p className="flex items-center gap-2 justify-center md:justify-end mt-4 md:mt-0">
                    Inspiring global minds <iconify-icon icon="solar:earth-bold" className="text-[#C2A75E]"></iconify-icon>
                </p>
            </div>
        </footer>
    );
};

export default Footer;
