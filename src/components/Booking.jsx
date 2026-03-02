import React, { useState } from 'react';


const GOOGLE_SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL;

const Booking = () => {
    const [submitting, setSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);
    const [submitError, setSubmitError] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitting(true);
        setSubmitSuccess(false);
        setSubmitError(false);

        const form = e.target;
        const formData = new FormData(form);

        fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            body: formData,
        })
            .then(response => {
                setSubmitting(false);
                setSubmitSuccess(true);
                form.reset();
                // Automatically clear success message after a few seconds
                setTimeout(() => setSubmitSuccess(false), 5000);
            })
            .catch(error => {
                console.error('Error!', error.message);
                setSubmitting(false);
                setSubmitError(true);
                setTimeout(() => setSubmitError(false), 5000);
            });
    };

    return (
        <section id="booking" className="py-32 px-6 relative overflow-hidden bg-[#F4F1EA] border-t-4 border-[#222222]">
            {/* Decorations */}
            <div className="absolute top-10 left-10 text-[#C2A75E] opacity-40 animate-spin-slow">
                <iconify-icon icon="solar:star-bold" width="100"></iconify-icon>
            </div>
            <div className="absolute bottom-10 right-10 text-[#1F3B2E] opacity-20 animate-float">
                <iconify-icon icon="solar:diploma-verified-bold" width="120"></iconify-icon>
            </div>

            <div className="max-w-4xl mx-auto relative z-10 rounded-3xl border-4 border-[#222222] p-8 md:p-16 bg-[#FFFFFF] hard-shadow shadow-[12px_12px_0px_0px_#222222]">

                <div className="text-center mb-10" data-aos="fade-down">
                    <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-[#222222] mb-4">
                        Arrange a  <br />
                        <span className="text-[#1F3B2E] font-serif italic">Consultation</span>
                    </h2>
                    <p className="text-lg text-[#222222]/70 font-medium">
                        Speak with our academic advisors to explore the most suitable pathway for your child.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <input name="ParentName" required type="text" placeholder="Parent Name" className="bg-[#F4F1EA] border-2 border-[#222222] rounded-xl px-4 py-3 outline-none focus:ring-4 focus:ring-[#C2A75E]/50 text-[#222222] placeholder-[#222222]/50 font-bold transition-all" data-aos="fade-up" data-aos-delay="200" />

                    <div className="grid grid-cols-2 gap-4" data-aos="fade-up" data-aos-delay="300">
                        <input name="ChildAge" required type="number" placeholder="Child's Age" min="5" max="25" className="bg-[#F4F1EA] border-2 border-[#222222] rounded-xl px-4 py-3 outline-none focus:ring-4 focus:ring-[#C2A75E]/50 text-[#222222] font-bold transition-all" />
                        <input name="SchoolYear" required type="text" placeholder="Current School Year" className="bg-[#F4F1EA] border-2 border-[#222222] rounded-xl px-4 py-3 outline-none focus:ring-4 focus:ring-[#C2A75E]/50 text-[#222222] font-bold transition-all" />
                    </div>

                    <input name="Email" required type="email" placeholder="Email Address" className="bg-[#F4F1EA] border-2 border-[#222222] rounded-xl px-4 py-3 outline-none focus:ring-4 focus:ring-[#C2A75E]/50 text-[#222222] placeholder-[#222222]/50 font-bold transition-all" data-aos="fade-up" data-aos-delay="400" />
                    <input name="Phone" required type="tel" placeholder="Phone Number" className="bg-[#F4F1EA] border-2 border-[#222222] rounded-xl px-4 py-3 outline-none focus:ring-4 focus:ring-[#C2A75E]/50 text-[#222222] placeholder-[#222222]/50 font-bold transition-all" data-aos="fade-up" data-aos-delay="500" />

                    <select name="AreaOfInterest" required defaultValue="" className="md:col-span-2 bg-[#F4F1EA] border-2 border-[#222222] rounded-xl px-4 py-3 outline-none focus:ring-4 focus:ring-[#C2A75E]/50 text-[#222222] font-bold transition-all appearance-none cursor-pointer" data-aos="fade-up" data-aos-delay="600">
                        <option value="" disabled>Select Area of Interest</option>
                        <option value="UK Academic Summer School">UK Academic Summer School</option>
                        <option value="Leadership & Global Citizenship">Leadership & Global Citizenship</option>
                        <option value="University Preparation Pathway">University Preparation Pathway</option>
                        <option value="International Cultural Exchange">International Cultural Exchange</option>
                        <option value="General Consultation">General Consultation</option>
                    </select>

                    <div className="md:col-span-2 flex flex-col items-center gap-4 mt-4" data-aos="fade-up" data-aos-delay="700">
                        <button disabled={submitting} type="submit" className="bg-[#1F3B2E] text-[#C2A75E] px-10 py-4 w-full md:w-auto rounded-xl font-bold text-lg hover:bg-[#C2A75E] hover:text-[#1F3B2E] transition-colors border-2 border-[#1F3B2E] shadow-[4px_4px_0px_0px_#222222] hover:shadow-[2px_2px_0px_0px_#222222] hover:translate-x-[2px] hover:translate-y-[2px] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed">
                            {submitting ? "Processing..." : "Request Consultation"}
                        </button>

                        <p className="text-xs text-[#222222]/60 font-medium text-center">Your privacy is important to us. Information is kept strictly confidential.</p>

                        {submitSuccess && (
                            <p className="text-sm font-bold text-[#25D366] bg-[#25D366]/10 px-4 py-2 rounded-lg">
                                Your request has been sent successfully! Our advisors will contact you shortly.
                            </p>
                        )}
                        {submitError && (
                            <p className="text-sm font-bold text-red-500 bg-red-500/10 px-4 py-2 rounded-lg">
                                There was an error sending your request. Please try again or contact us directly.
                            </p>
                        )}
                    </div>
                </form>
            </div>
        </section>
    );
};

export default Booking;
