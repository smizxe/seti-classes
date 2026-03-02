import React from 'react';

const WhyChooseUs = () => {
    return (
        <section className="py-24 bg-[#F4F1EA] relative overflow-hidden text-[#222222] border-t-4 border-[#222222]">

            <div className="max-w-3xl mx-auto px-6 flex flex-col items-center text-center relative z-10">

                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border-2 border-[#222222] bg-[#F4F1EA] text-[#222222] text-sm font-bold mb-8 shadow-[4px_4px_0px_0px_#222222]" data-aos="fade-up">
                    <iconify-icon icon="solar:map-point-wave-bold" width="16" className="text-[#1F3B2E]"></iconify-icon>
                    THE JOURNEY
                </div>

                <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-12" data-aos="fade-up" data-aos-delay="100">
                    Our Structured <br /><span className="text-stroke italic font-serif text-[#C2A75E]">Pathway</span>
                </h2>

                <div className="w-full space-y-4 text-left">
                    <div className="bg-white px-6 py-4 rounded-xl border-2 border-[#222222] shadow-[4px_4px_0px_0px_#1F3B2E] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_#1F3B2E] transition-all flex items-center gap-4" data-aos="fade-up" data-aos-delay="200">
                        <div className="bg-[#1F3B2E] p-2 rounded-lg text-[#F4F1EA] font-bold w-12 h-12 flex items-center justify-center shrink-0 text-xl">1</div>
                        <h4 className="font-bold text-lg">Initial Consultation</h4>
                    </div>

                    <div className="bg-white px-6 py-4 rounded-xl border-2 border-[#222222] shadow-[4px_4px_0px_0px_#1F3B2E] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_#1F3B2E] transition-all flex items-center gap-4" data-aos="fade-up" data-aos-delay="300">
                        <div className="bg-[#C2A75E] p-2 rounded-lg text-[#222222] font-bold w-12 h-12 flex items-center justify-center shrink-0 text-xl">2</div>
                        <h4 className="font-bold text-lg">Academic Assessment</h4>
                    </div>

                    <div className="bg-white px-6 py-4 rounded-xl border-2 border-[#222222] shadow-[4px_4px_0px_0px_#1F3B2E] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_#1F3B2E] transition-all flex items-center gap-4" data-aos="fade-up" data-aos-delay="400">
                        <div className="bg-[#1F3B2E] p-2 rounded-lg text-[#F4F1EA] font-bold w-12 h-12 flex items-center justify-center shrink-0 text-xl">3</div>
                        <h4 className="font-bold text-lg">Personalised Recommendation</h4>
                    </div>

                    <div className="bg-white px-6 py-4 rounded-xl border-2 border-[#222222] shadow-[4px_4px_0px_0px_#1F3B2E] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_#1F3B2E] transition-all flex items-center gap-4" data-aos="fade-up" data-aos-delay="500">
                        <div className="bg-[#C2A75E] p-2 rounded-lg text-[#222222] font-bold w-12 h-12 flex items-center justify-center shrink-0 text-xl">4</div>
                        <h4 className="font-bold text-lg">Preparation & Guidance</h4>
                    </div>

                    <div className="bg-white px-6 py-4 rounded-xl border-2 border-[#222222] shadow-[4px_4px_0px_0px_#1F3B2E] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_#1F3B2E] transition-all flex items-center gap-4" data-aos="fade-up" data-aos-delay="600">
                        <div className="bg-[#1F3B2E] p-2 rounded-lg text-[#F4F1EA] font-bold w-12 h-12 flex items-center justify-center shrink-0 text-xl">5</div>
                        <h4 className="font-bold text-lg">Ongoing Support</h4>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default WhyChooseUs;
