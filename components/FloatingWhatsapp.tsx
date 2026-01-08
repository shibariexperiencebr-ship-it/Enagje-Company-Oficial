import React from 'react';
import { MessageCircle } from 'lucide-react';

const FloatingWhatsapp = () => {
  return (
    <a 
        href="https://wa.me/27997049566" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-[90] bg-[#25D366] text-white p-4 rounded-full shadow-[0_0_20px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform duration-300 flex items-center justify-center"
        aria-label="Falar no WhatsApp"
    >
        <MessageCircle size={28} />
    </a>
  );
};

export default FloatingWhatsapp;