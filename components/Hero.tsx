import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="hero" className="relative pt-20 pb-0 px-6 flex flex-col justify-center min-h-[100dvh] overflow-hidden">
      {/* Background Circuit Pattern */}
      <div className="absolute inset-0 circuit-bg opacity-30 pointer-events-none"></div>
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-neonVolt/5 blur-[120px] rounded-full -z-10 pointer-events-none"></div>

      <div className="container mx-auto max-w-5xl relative z-10 flex flex-col justify-center h-full">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
          className="font-mono text-neonVolt text-[10px] block mb-4 tracking-[0.4em]"
        >
          // PROTOCOLO DE INTERVENÇÃO DIGITAL 2.0
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.7 }}
          className="text-4xl md:text-7xl lg:text-[80px] font-black tracking-tighter leading-[0.9] mb-6"
        >
          Sua empresa é excelente no mundo real. <br />
          <span className="text-zinc-700">É hora do digital descobrir.</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.9 }}
          className="text-zinc-400 text-sm md:text-lg max-w-2xl mb-8 leading-relaxed"
        >
          Não fazemos "posts". Somos uma Consultoria Comercial Digital focada em estancar a perda de clientes e transformar sua competência real em autoridade inquestionável.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 1.1 }}
          className="flex flex-col md:flex-row gap-0 max-w-xl border border-zinc-800 focus-within:border-neonVolt transition-all bg-black/50 backdrop-blur-sm"
        >
          <div className="flex-1 bg-transparent flex items-center px-4 py-3 md:px-6 md:py-4">
            <span className="font-mono text-zinc-600 text-xs md:text-sm mr-2 select-none">engaje.com/</span>
            <input 
              type="text" 
              placeholder="seu-instagram-ou-site" 
              className="bg-transparent border-none focus:ring-0 text-white placeholder-zinc-700 w-full font-mono outline-none text-xs md:text-sm"
            />
          </div>
          <a href="#protocol" className="bg-neonVolt text-industrial px-6 py-3 md:px-8 md:py-4 text-[10px] md:text-xs font-black uppercase tracking-widest hover:bg-white transition-all whitespace-nowrap flex items-center justify-center">
            Solicitar Diagnóstico
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;