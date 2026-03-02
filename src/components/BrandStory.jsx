import React from 'react';


const BrandStory = () => {
    return (
        <section id="about" className="py-24 px-6 md:px-12 relative max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="relative z-10 order-2 lg:order-1">
                    <div className="inline-block bg-[#C2A75E] text-[#222222] font-bold px-3 py-1 rounded border-2 border-[#222222] mb-6 shadow-[2px_2px_0px_0px_#222222]" data-aos="fade-up">
                        ABOUT US
                    </div>
                    <h2 className="text-5xl md:text-6xl font-bold tracking-tighter text-[#222222] mb-8 leading-[1.1]" data-aos="fade-up" data-aos-delay="200">
                        A Thoughtful Approach <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1F3B2E] to-[#C2A75E] italic font-serif">to Academic Growth.</span>
                    </h2>
                    <div className="space-y-6 text-xl text-[#222222]/80 font-medium" data-aos="fade-up" data-aos-delay="400">
                        <p>
                            <span className="font-bold text-[#222222]">Structure & Transparency.</span> SETI Classes supports students through carefully designed programmes that combine academic depth, personal development, and international perspective.
                        </p>
                        <p>
                            Our approach is structured, transparent, and strictly tailored to each student's specific ambitions, drawing inspiration from the academic rigour of UK independent schools and Oxbridge summer programmes.
                        </p>
                    </div>

                    <div className="mt-10 flex flex-wrap gap-4" data-aos="fade-up" data-aos-delay="600">
                        <div className="bg-[#F4F1EA] border-2 border-[#222222] px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2">
                            <div className="w-3 h-3 bg-[#1F3B2E] rounded-full"></div> Academic
                        </div>
                        <div className="bg-[#F4F1EA] border-2 border-[#222222] px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2">
                            <div className="w-3 h-3 bg-[#C2A75E] rounded-full"></div> Structured
                        </div>
                        <div className="bg-[#F4F1EA] border-2 border-[#222222] px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2">
                            <div className="w-3 h-3 bg-[#1F3B2E] rounded-full opacity-70"></div> Prestigious
                        </div>
                    </div>
                </div>

                <div className="relative h-[500px] w-full order-1 lg:order-2" data-aos="fade-left" data-aos-delay="300">
                    {/* Abstract Graphic */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        {/* Left Shape */}
                        <div className="w-64 h-80 bg-[#1F3B2E] rounded-t-full rounded-b-full absolute left-4 md:left-10 top-0 opacity-90 animate-float z-10 border-4 border-[#F4F1EA] overflow-hidden">
                            <img src="/images/oxford_campus.png" className="w-full h-full object-cover opacity-80 mix-blend-overlay" alt="Academic learning" />
                        </div>
                        {/* Right Shape */}
                        <div className="w-64 h-80 bg-[#C2A75E] rounded-t-full rounded-b-full absolute right-4 md:right-10 bottom-0 opacity-90 animate-float-delayed z-10 border-4 border-[#F4F1EA] overflow-hidden">
                            <img src="/images/library_mentoring.png" className="w-full h-full object-cover opacity-80 mix-blend-overlay" alt="Student guidance" />
                        </div>

                        {/* Center overlap badge */}
                        <div className="z-20 text-center bg-[#F4F1EA]/90 backdrop-blur-sm p-6 rounded-2xl border-2 border-[#222222] shadow-xl rotate-3">
                            <iconify-icon icon="solar:diploma-verified-bold" className="text-[#C2A75E] text-5xl mb-2"></iconify-icon>
                            <p className="font-serif italic font-bold text-xl text-[#222222]">Proven Excellence</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BrandStory;
