import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SocialProof from './components/SocialProof';
import DigitalShowcase from './components/DigitalShowcase';
import Gap from './components/Gap';
import Methodology from './components/Methodology';
import Features from './components/Features';
import Services from './components/Services';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import FloatingWhatsapp from './components/FloatingWhatsapp';

export default function App() {
  // Smooth scroll behavior helper
  useEffect(() => {
    document.documentElement.classList.add('scroll-smooth');
    return () => {
      document.documentElement.classList.remove('scroll-smooth');
    };
  }, []);

  return (
    <div className="min-h-screen bg-transparent text-white selection:bg-neonVolt selection:text-black overflow-x-hidden relative">
      <Header />
      <main>
        <Hero />
        <SocialProof />
        <DigitalShowcase />
        <Gap />
        <Methodology />
        <Features />
        <Services />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWhatsapp />
    </div>
  );
}