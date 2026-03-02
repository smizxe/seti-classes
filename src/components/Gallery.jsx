import React from 'react';


const Gallery = () => {
    return (
        <section id="gallery" className="py-24 bg-[#1F3B2E] relative overflow-hidden text-[#F4F1EA] border-t-4 border-[#222222]">
            <div className="absolute inset-0 bg-[#000000] opacity-5 mix-blend-overlay pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10 text-center mb-16">
                <h2 className="text-5xl md:text-6xl font-black tracking-tight mb-4" data-aos="fade-up">
                    Why Parents <span className="font-serif italic text-[#C2A75E]">Trust SETI</span>
                </h2>
                <p className="text-xl font-medium text-[#F4F1EA]/80 max-w-2xl mx-auto" data-aos="fade-up" data-aos-delay="200">
                    A commitment to excellence, transparent communication, and the highest standards of care.
                </p>
            </div>

            <div className="max-w-7xl mx-auto px-6">
                {/* Simple Masonry-like Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                    <div className="space-y-6">
                        <div className="rounded-2xl overflow-hidden border-2 border-[#222222] hard-shadow bg-gray-200 relative group" data-aos="fade-up" data-aos-delay="300">
                            <img src="/images/gallery_campus.png" className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700 grayscale mix-blend-luminosity" alt="Personalised attention" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#1F3B2E]/90 to-transparent flex items-end p-6">
                                <h3 className="font-bold text-xl text-[#F4F1EA]">Personalised attention</h3>
                            </div>
                        </div>
                        <div className="rounded-2xl overflow-hidden border-2 border-[#222222] hard-shadow bg-gray-200 relative group" data-aos="fade-up" data-aos-delay="400">
                            <img src="/images/study_group.png" className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700 grayscale mix-blend-luminosity" alt="Academic rigour" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#1F3B2E]/90 to-transparent flex items-end p-6">
                                <h3 className="font-bold text-xl text-[#F4F1EA]">Academic rigour</h3>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6 lg:mt-12">
                        <div className="rounded-2xl overflow-hidden border-2 border-[#222222] hard-shadow bg-gray-200 relative group" data-aos="fade-up" data-aos-delay="500">
                            <div className="absolute top-4 right-4 bg-[#C2A75E] text-[#222222] p-2 rounded-full border-2 border-[#222222] rotate-12 z-10">
                                <iconify-icon icon="solar:shield-check-bold" width="24"></iconify-icon>
                            </div>
                            <img src="/images/gallery_collab.png" className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700 grayscale mix-blend-luminosity" alt="Student safety & supervision" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#1F3B2E]/90 to-transparent flex items-end p-6">
                                <h3 className="font-bold text-xl text-[#F4F1EA]">Student safety & supervision</h3>
                            </div>
                        </div>
                        <div className="rounded-2xl overflow-hidden border-2 border-[#222222] hard-shadow bg-gray-200 relative group" data-aos="fade-up" data-aos-delay="600">
                            <img src="/images/library_mentoring.png" className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700 grayscale mix-blend-luminosity" alt="Transparent communication" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#1F3B2E]/90 to-transparent flex items-end p-6">
                                <h3 className="font-bold text-xl text-[#F4F1EA]">Transparent communication</h3>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="rounded-2xl overflow-hidden border-2 border-[#222222] hard-shadow bg-gray-200" data-aos="fade-up" data-aos-delay="700">
                            <img src="/images/student_debate.png" className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700 grayscale mix-blend-luminosity" alt="Trusted by parents" />
                        </div>
                        <div className="rounded-2xl overflow-hidden border-2 border-[#222222] hard-shadow bg-gray-200" data-aos="fade-up" data-aos-delay="800">
                            <img src="/images/academic_writing.png" className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700 grayscale mix-blend-luminosity" alt="Safe environment" />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Gallery;
