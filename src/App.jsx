import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeBanner from './components/MarqueeBanner';
import BrandStory from './components/BrandStory';
import Experiences from './components/Experiences';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Booking from './components/Booking';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: 'ease-out-cubic',
      once: true,
      offset: 50,
    });
  }, []);
  return (
    <div className="antialiased selection:bg-[#C2A75E] selection:text-[#222222] overflow-x-hidden w-full relative">
      <div className="bg-noise"></div>

      <Navbar />

      <main>
        <Hero />
        <MarqueeBanner />
        <BrandStory />
        <Experiences />
        <WhyChooseUs />
        <Gallery />
        <Testimonials />
        <Booking />
      </main>

      <Footer />
    </div>
  );
}

export default App;
