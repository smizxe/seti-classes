import React from 'react';


const Testimonials = () => {
    return (
        <section className="py-24 bg-[#C2A75E] relative overflow-hidden border-t-4 border-[#222222]">
            {/* Background Noise for texture */}
            <div className="absolute inset-0 bg-[#000000] opacity-[0.03] mix-blend-overlay pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10 text-center mb-16" data-aos="fade-down">
                <h2 className="text-5xl md:text-6xl font-black tracking-tight text-[#222222] mb-4">
                    Confidence. Clarity. <span className="font-serif italic text-[#F4F1EA]">Capability.</span>
                </h2>
                <p className="text-[#222222]/80 font-medium text-lg mt-4 max-w-2xl mx-auto">
                    Hear from parents about the transformative impact of our structured academic programmes.
                </p>
            </div>

            <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                {/* Review 1 */}
                <div className="bg-[#F4F1EA] p-8 rounded-2xl border-4 border-[#222222] hard-shadow transform rotate-1 hover:rotate-0 transition-transform" data-aos="fade-up" data-aos-delay="200">
                    <div className="flex gap-1 text-[#1F3B2E] mb-4">
                        <iconify-icon icon="solar:star-bold" width="20"></iconify-icon>
                        <iconify-icon icon="solar:star-bold" width="20"></iconify-icon>
                        <iconify-icon icon="solar:star-bold" width="20"></iconify-icon>
                        <iconify-icon icon="solar:star-bold" width="20"></iconify-icon>
                        <iconify-icon icon="solar:star-bold" width="20"></iconify-icon>
                    </div>

                    <div className="mb-6 space-y-2">
                        <p className="text-sm text-[#222222]/60 font-bold line-through">Before: Hesitant participation</p>
                        <p className="text-md text-[#1F3B2E] font-bold">After: Confident communication</p>
                    </div>

                    <p className="font-medium text-[#222222]/90 mb-6 font-serif italic text-lg leading-relaxed">
                        "The transformation in my son has been remarkable. The academic rigour combined with the supportive environment gave him the confidence he previously lacked."
                    </p>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#1F3B2E] text-[#F4F1EA] flex items-center justify-center font-bold border-2 border-[#222222]">E</div>
                        <div>
                            <h5 className="font-bold text-[#222222]">Eleanor H.</h5>
                            <p className="text-xs font-bold text-[#222222]/60 uppercase">London, UK</p>
                        </div>
                    </div>
                </div>

                {/* Review 2 */}
                <div className="bg-[#F4F1EA] p-8 rounded-2xl border-4 border-[#222222] hard-shadow-sm transform -rotate-2 hover:rotate-0 transition-transform" data-aos="fade-up" data-aos-delay="400">
                    <div className="flex gap-1 text-[#1F3B2E] mb-4">
                        <iconify-icon icon="solar:star-bold" width="20"></iconify-icon>
                        <iconify-icon icon="solar:star-bold" width="20"></iconify-icon>
                        <iconify-icon icon="solar:star-bold" width="20"></iconify-icon>
                        <iconify-icon icon="solar:star-bold" width="20"></iconify-icon>
                        <iconify-icon icon="solar:star-bold" width="20"></iconify-icon>
                    </div>

                    <div className="mb-6 space-y-2">
                        <p className="text-sm text-[#222222]/60 font-bold line-through">Before: Limited global exposure</p>
                        <p className="text-md text-[#1F3B2E] font-bold">After: Independent thinking</p>
                    </div>

                    <p className="font-medium text-[#222222]/90 mb-6 font-serif italic text-lg leading-relaxed">
                        "A truly exceptional programme. My daughter returned not only more intellectually curious but with a grounded, independent approach to her studies."
                    </p>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#C2A75E] text-[#222222] flex items-center justify-center font-bold border-2 border-[#222222]">R</div>
                        <div>
                            <h5 className="font-bold text-[#222222]">Richard M.</h5>
                            <p className="text-xs font-bold text-[#222222]/60 uppercase">Surrey, UK</p>
                        </div>
                    </div>
                </div>

                {/* Review 3 */}
                <div className="bg-[#F4F1EA] p-8 rounded-2xl border-4 border-[#222222] hard-shadow transform rotate-2 hover:rotate-0 transition-transform" data-aos="fade-up" data-aos-delay="600">
                    <div className="flex gap-1 text-[#1F3B2E] mb-4">
                        <iconify-icon icon="solar:star-bold" width="20"></iconify-icon>
                        <iconify-icon icon="solar:star-bold" width="20"></iconify-icon>
                        <iconify-icon icon="solar:star-bold" width="20"></iconify-icon>
                        <iconify-icon icon="solar:star-bold" width="20"></iconify-icon>
                        <iconify-icon icon="solar:star-bold" width="20"></iconify-icon>
                    </div>

                    <div className="mb-6 space-y-2">
                        <p className="text-sm text-[#222222]/60 font-bold line-through">Before: Unclear academic direction</p>
                        <p className="text-md text-[#1F3B2E] font-bold">After: Clear academic ambitions</p>
                    </div>

                    <p className="font-medium text-[#222222]/90 mb-6 font-serif italic text-lg leading-relaxed">
                        "The clarity she gained regarding her university path was invaluable. The mentors provided exactly the right balance of challenge and support."
                    </p>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#1F3B2E] text-[#F4F1EA] flex items-center justify-center font-bold border-2 border-[#222222]">V</div>
                        <div>
                            <h5 className="font-bold text-[#222222]">Victoria C.</h5>
                            <p className="text-xs font-bold text-[#222222]/60 uppercase">Oxford, UK</p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Testimonials;
