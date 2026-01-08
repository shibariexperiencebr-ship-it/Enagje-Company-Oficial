import React from 'react';
import { motion } from 'framer-motion';
import { Gem, Cpu } from 'lucide-react';

const Methodology = () => {
  return (
    <section className="py-20 px-6 bg-zinc-950 border-y border-zinc-900">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-16">
            <span className="font-mono text-xs text-zinc-500 tracking-[0.4em] uppercase">Metodologia Proprietária</span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter mt-4 text-white">
                Arquitetura Comercial: <br/> <span className="text-neonVolt">O Modelo Engaje.</span>
            </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
            {/* Card 1 */}
            <motion.div 
                whileHover={{ y: -5 }}
                className="bg-industrial border border-zinc-800 p-10 hover:border-neonVolt/30 transition-all duration-300 relative group overflow-hidden text-center"
            >
                <div className="absolute top-0 right-0 p-4 opacity-10 font-black text-6xl text-zinc-700 select-none">01</div>
                
                {/* Premium Icon Container - Estética Moderna */}
                <div className="relative w-24 h-24 mb-8 mx-auto flex items-center justify-center">
                    {/* Background Elements */}
                    <div className="absolute inset-0 rounded-full border border-zinc-800/50"></div>
                    <div className="absolute inset-0 rounded-full border-t border-neonVolt/20 animate-spin duration-[10s]"></div>
                    <div className="absolute inset-2 rounded-full border border-dashed border-zinc-700/50"></div>
                    
                    {/* Glass Core */}
                    <div className="absolute inset-4 bg-gradient-to-b from-zinc-800/20 to-zinc-900/80 backdrop-blur-md rounded-xl border border-white/5 flex items-center justify-center shadow-inner group-hover:shadow-[0_0_20px_rgba(223,255,0,0.1)] transition-all duration-500">
                        <div className="absolute inset-0 bg-neonVolt/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"></div>
                        <Gem size={28} className="text-zinc-400 group-hover:text-neonVolt transition-colors duration-300 relative z-10" strokeWidth={1.5} />
                    </div>
                    
                    {/* Floating Particles */}
                    <div className="absolute -top-1 right-2 w-1 h-1 bg-neonVolt rounded-full opacity-0 group-hover:opacity-100 transition-opacity delay-100"></div>
                    <div className="absolute bottom-1 left-2 w-1 h-1 bg-zinc-600 rounded-full"></div>
                </div>

                <h3 className="text-xl font-bold uppercase tracking-tight mb-4">01. Estética Moderna</h3>
                <p className="text-zinc-500 leading-relaxed text-sm">
                    Nossa entrega é artesanal na estética, garantindo que sua marca tenha uma percepção de valor altíssima. Cada pixel é posicionado para comunicar exclusividade e inovação.
                </p>
            </motion.div>

            {/* Card 2 */}
            <motion.div 
                whileHover={{ y: -5 }}
                className="bg-industrial border border-zinc-800 p-10 hover:border-neonVolt/30 transition-all duration-300 relative group overflow-hidden text-center"
            >
                <div className="absolute top-0 right-0 p-4 opacity-10 font-black text-6xl text-zinc-700 select-none">02</div>
                
                {/* Premium Icon Container - Rigor Industrial */}
                <div className="relative w-24 h-24 mb-8 mx-auto flex items-center justify-center">
                     {/* Background Elements - Hex/Geometric feel */}
                    <div className="absolute inset-0 border border-zinc-800/50 rotate-45"></div>
                    <div className="absolute inset-0 border-r border-neonVolt/20 rotate-45 transition-transform duration-[10s] group-hover:rotate-[225deg]"></div>
                    <div className="absolute inset-3 border border-zinc-700/50"></div>
                    
                    {/* Glass Core */}
                    <div className="absolute inset-4 bg-gradient-to-b from-zinc-800/20 to-zinc-900/80 backdrop-blur-md border border-white/5 flex items-center justify-center shadow-inner group-hover:shadow-[0_0_20px_rgba(223,255,0,0.1)] transition-all duration-500">
                        <div className="absolute inset-0 bg-neonVolt/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <Cpu size={28} className="text-zinc-400 group-hover:text-neonVolt transition-colors duration-300 relative z-10" strokeWidth={1.5} />
                        
                        {/* Tech Accents */}
                        <div className="absolute -right-[1px] top-2 w-[2px] h-2 bg-zinc-600 group-hover:bg-neonVolt transition-colors"></div>
                        <div className="absolute -left-[1px] bottom-2 w-[2px] h-2 bg-zinc-600 group-hover:bg-neonVolt transition-colors"></div>
                    </div>
                </div>

                <h3 className="text-xl font-bold uppercase tracking-tight mb-4">02. Rigor Industrial</h3>
                <p className="text-zinc-500 leading-relaxed text-sm">
                    Nosso processo é industrial: utilizamos Inteligência Artificial para entregar com velocidade e precisão técnica. Sem atrasos, sem desculpas. Apenas o padrão de prontidão.
                </p>
            </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Methodology;