import React, { useRef, useState } from 'react';


const Experiences = () => {
    const scrollContainerRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);

    const scroll = (direction) => {
        if (scrollContainerRef.current) {
            const { current } = scrollContainerRef;
            const scrollAmount = direction === 'left' ? -400 : 400;
            current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    };

    const handleMouseDown = (e) => {
        setIsDragging(true);
        setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
        setScrollLeft(scrollContainerRef.current.scrollLeft);
    };

    const handleMouseLeave = () => {
        setIsDragging(false);
    };

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    const handleMouseMove = (e) => {
        if (!isDragging) return;
        e.preventDefault();
        const x = e.pageX - scrollContainerRef.current.offsetLeft;
        const walk = (x - startX) * 2; // Scroll-fast factor
        scrollContainerRef.current.scrollLeft = scrollLeft - walk;
    };

    return (
        <section id="experiences" className="py-20 bg-[#1F3B2E] overflow-hidden relative border-t-4 border-[#F4F1EA]">

            <div className="flex justify-between items-end px-6 md:px-12 max-w-7xl mx-auto mb-12">
                <div data-aos="fade-right">
                    <h2 className="text-4xl md:text-5xl font-black text-[#F4F1EA]">Featured Programmes</h2>
                    <p className="text-[#C2A75E] mt-2 font-serif italic text-xl">Structured. Rigorous. Transformative.</p>
                </div>
                <div className="hidden md:flex gap-2" data-aos="fade-left" data-aos-delay="200">
                    <button
                        onClick={() => scroll('left')}
                        className="w-12 h-12 rounded-full border-2 border-[#F4F1EA] text-[#F4F1EA] flex items-center justify-center hover:bg-[#C2A75E] hover:text-[#222222] transition-colors"
                    >
                        <iconify-icon icon="solar:arrow-left-linear" width="24"></iconify-icon>
                    </button>
                    <button
                        onClick={() => scroll('right')}
                        className="w-12 h-12 rounded-full border-2 border-[#F4F1EA] text-[#F4F1EA] flex items-center justify-center hover:bg-[#C2A75E] hover:text-[#222222] transition-colors"
                    >
                        <iconify-icon icon="solar:arrow-right-linear" width="24"></iconify-icon>
                    </button>
                </div>
            </div>

            {/* Scroll Container */}
            <div
                ref={scrollContainerRef}
                onMouseDown={handleMouseDown}
                onMouseLeave={handleMouseLeave}
                onMouseUp={handleMouseUp}
                onMouseMove={handleMouseMove}
                className={`flex overflow-x-auto gap-8 px-6 md:px-12 pb-12 snap-x no-scrollbar ${isDragging ? 'cursor-grabbing' : 'cursor-grab'} select-none`}
            >

                {/* Card 1 */}
                <div className="flex-shrink-0 snap-center relative group" data-aos="fade-up" data-aos-delay="300">
                    <div className="w-[300px] md:w-[400px] bg-[#F4F1EA] p-3 pb-8 rounded-lg rotate-2 hard-shadow group-hover:rotate-0 transition-transform duration-300">
                        <div className="bg-black w-full h-[250px] rounded border border-[#222222] flex items-center justify-center relative overflow-hidden mb-4">
                            <img draggable="false" src="/images/oxford_campus.png" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale mix-blend-luminosity" alt="UK Academic Summer School" />
                            <div className="absolute top-3 left-3 bg-[#F4F1EA] text-[#222222] px-2 py-1 rounded text-xs font-bold border border-[#222222]">Age: 12-18</div>
                        </div>
                        <h3 className="font-serif italic font-bold text-2xl text-[#222222]">UK Academic Summer School</h3>
                        <p className="text-sm font-medium mt-2 text-[#222222]/80 mb-4">Focus: Academic writing, critical thinking, public speaking.</p>
                        <div className="flex justify-between items-center text-sm">
                            <span className="font-bold flex items-center gap-1"><iconify-icon icon="solar:clock-circle-bold" className="text-[#1F3B2E]"></iconify-icon> 2-4 Weeks</span>
                            <button className="bg-[#1F3B2E] text-[#C2A75E] px-4 py-1.5 rounded-full hover:bg-[#C2A75E] hover:text-[#1F3B2E] transition-colors font-bold border border-[#1F3B2E]">View Details</button>
                        </div>
                    </div>
                </div>

                {/* Card 2 */}
                <div className="flex-shrink-0 snap-center relative group mt-8" data-aos="fade-up" data-aos-delay="400">
                    <div className="w-[300px] md:w-[400px] bg-[#F4F1EA] p-3 pb-8 rounded-lg -rotate-3 hard-shadow group-hover:rotate-0 transition-transform duration-300">
                        <div className="bg-black w-full h-[250px] rounded border border-[#222222] flex items-center justify-center relative overflow-hidden mb-4">
                            <img draggable="false" src="/images/student_debate.png" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale mix-blend-luminosity" alt="Leadership & Global Citizenship" />
                            <div className="absolute top-3 left-3 bg-[#F4F1EA] text-[#222222] px-2 py-1 rounded text-xs font-bold border border-[#222222]">Age: 14-18</div>
                        </div>
                        <h3 className="font-serif italic font-bold text-2xl text-[#222222]">Leadership & Global Citizenship</h3>
                        <p className="text-sm font-medium mt-2 text-[#222222]/80 mb-4">Focus: Debate, collaboration, confidence building.</p>
                        <div className="flex justify-between items-center text-sm">
                            <span className="font-bold flex items-center gap-1"><iconify-icon icon="solar:clock-circle-bold" className="text-[#C2A75E]"></iconify-icon> 2 Weeks</span>
                            <button className="bg-[#1F3B2E] text-[#C2A75E] px-4 py-1.5 rounded-full hover:bg-[#C2A75E] hover:text-[#1F3B2E] transition-colors font-bold border border-[#1F3B2E]">View Details</button>
                        </div>
                    </div>
                </div>

                {/* Card 3 */}
                <div className="flex-shrink-0 snap-center relative group" data-aos="fade-up" data-aos-delay="500">
                    <div className="w-[300px] md:w-[400px] bg-[#F4F1EA] p-3 pb-8 rounded-lg rotate-1 hard-shadow group-hover:rotate-0 transition-transform duration-300">
                        <div className="bg-black w-full h-[250px] rounded border border-[#222222] flex items-center justify-center relative overflow-hidden mb-4">
                            <img draggable="false" src="/images/academic_writing.png" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale mix-blend-luminosity" alt="University Preparation Pathway" />
                            <div className="absolute top-3 left-3 bg-[#F4F1EA] text-[#222222] px-2 py-1 rounded text-xs font-bold border border-[#222222]">Age: 16-18</div>
                        </div>
                        <h3 className="font-serif italic font-bold text-2xl text-[#222222]">University Preparation Pathway</h3>
                        <p className="text-sm font-medium mt-2 text-[#222222]/80 mb-4">Focus: Personal statements, interview preparation, academic mentoring.</p>
                        <div className="flex justify-between items-center text-sm">
                            <span className="font-bold flex items-center gap-1"><iconify-icon icon="solar:clock-circle-bold" className="text-[#1F3B2E]"></iconify-icon> 4 Weeks</span>
                            <button className="bg-[#1F3B2E] text-[#C2A75E] px-4 py-1.5 rounded-full hover:bg-[#C2A75E] hover:text-[#1F3B2E] transition-colors font-bold border border-[#1F3B2E]">View Details</button>
                        </div>
                    </div>
                </div>

                {/* Card 4 */}
                <div className="flex-shrink-0 snap-center relative group mt-6" data-aos="fade-up" data-aos-delay="600">
                    <div className="w-[300px] md:w-[400px] bg-[#F4F1EA] p-3 pb-8 rounded-lg -rotate-2 hard-shadow group-hover:rotate-0 transition-transform duration-300">
                        <div className="bg-black w-full h-[250px] rounded border border-[#222222] flex items-center justify-center relative overflow-hidden mb-4">
                            <img draggable="false" src="/images/cultural_exchange.png" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale mix-blend-luminosity" alt="International Cultural Exchange" />
                            <div className="absolute top-3 left-3 bg-[#F4F1EA] text-[#222222] px-2 py-1 rounded text-xs font-bold border border-[#222222]">Age: 10-14</div>
                        </div>
                        <h3 className="font-serif italic font-bold text-2xl text-[#222222]">International Cultural Exchange</h3>
                        <p className="text-sm font-medium mt-2 text-[#222222]/80 mb-4">Focus: Cross-cultural exposure and global awareness.</p>
                        <div className="flex justify-between items-center text-sm">
                            <span className="font-bold flex items-center gap-1"><iconify-icon icon="solar:clock-circle-bold" className="text-[#C2A75E]"></iconify-icon> 1-3 Weeks</span>
                            <button className="bg-[#1F3B2E] text-[#C2A75E] px-4 py-1.5 rounded-full hover:bg-[#C2A75E] hover:text-[#1F3B2E] transition-colors font-bold border border-[#1F3B2E]">View Details</button>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Experiences;
