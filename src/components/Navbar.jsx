import React from 'react';

const Navbar = () => {
    return (
        <nav className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4" data-aos="fade-down" data-aos-duration="1200">
            <div className="bg-[#F4F1EA]/90 backdrop-blur-md hard-shadow rounded-full px-4 py-2 flex items-center gap-4 max-w-3xl w-full justify-between transition-all">
                {/* Logo */}
                <a href="#" className="flex items-center gap-3 bg-[#1F3B2E] text-[#F4F1EA] px-4 py-2 rounded-full hover:bg-[#C2A75E] transition-colors group">
                    <span className="font-serif italic font-bold text-xl group-hover:rotate-12 transition-transform block">S</span>
                    <span className="font-bold tracking-tight text-sm">SETI Classes</span>
                </a>

                {/* Navigation Links */}
                <div className="hidden md:flex gap-4 items-center">
                    <a href="#about" className="text-sm font-medium text-[#222222] hover:text-[#C2A75E] transition-colors">
                        Approach
                    </a>
                    <a href="#experiences" className="text-sm font-medium text-[#222222] hover:text-[#C2A75E] transition-colors">
                        Programmes
                    </a>
                    <a href="#gallery" className="text-sm font-medium text-[#222222] hover:text-[#C2A75E] transition-colors">
                        Gallery
                    </a>
                </div>

                {/* Auth / Action */}
                <div className="flex items-center gap-2">
                    <a href="#booking" className="bg-[#1F3B2E] hover:bg-[#C2A75E] text-[#F4F1EA] hover:text-[#222222] px-6 py-2.5 rounded-full text-sm font-bold border-2 border-[#1F3B2E] shadow-[2px_2px_0px_0px_#1F3B2E] hover:shadow-[2px_2px_0px_0px_#C2A75E] active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all flex items-center gap-2">
                        Consultation
                        <iconify-icon icon="solar:arrow-right-linear" width="18"></iconify-icon>
                    </a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
