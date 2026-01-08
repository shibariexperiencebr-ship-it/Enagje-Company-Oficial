import React from 'react';
import { motion } from 'framer-motion';

const Gap = () => {
  return (
    <section id="diferenciais" className="py-20 px-6 bg-industrial relative">
        <div className="absolute inset-0 circuit-bg opacity-30 pointer-events-none"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 pointer-events-none"></div>
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-8 leading-tight">
              Existe uma "infiltração" na sua imagem digital desviando seus clientes.
            </h2>
            <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
              Você cuidou de cada detalhe do seu negócio físico, mas sua vitrine no Google e Instagram está abandonada. Esse descompasso cria o <strong>Gap de Credibilidade</strong>: o bom cliente chega até sua porta digital, sente desconfiança e clica no vizinho.
            </p>
            <p className="text-zinc-500 text-sm italic border-l-2 border-zinc-800 pl-4">
               Nós não vendemos milagres; nós apenas polimos o que já brilha e corrigimos as falhas que impedem o seu engajamento.
            </p>
          </motion.div>
          
          <div className="space-y-6">
            {/* Failure Panel - Enhanced */}
            <motion.div 
              initial={{ clipPath: 'inset(0 0 100% 0)' }}
              whileInView={{ clipPath: 'inset(0 0 0% 0)' }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "circOut" }}
              className="relative p-8 bg-[#0F0505] border border-failRed/30 overflow-hidden group"
            >
              {/* Decorative elements for 'alert' look */}
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-failRed/50 to-transparent"></div>
              <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-failRed/50 to-transparent"></div>
              <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,#FF313105_10px,#FF313105_20px)]"></div>
              
              <div className="relative z-10 flex justify-between items-start">
                  <div>
                    <span className="font-mono text-failRed text-[10px] block mb-3 tracking-widest uppercase flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-failRed animate-pulse"></span>
                        STATUS: FALHA NA CONVERSÃO
                    </span>
                    <div className="text-2xl font-bold italic opacity-60 text-zinc-400">
                        "Vitrine Genérica"
                    </div>
                  </div>
                  <div className="text-failRed/20 font-mono text-4xl font-black">!</div>
              </div>
            </motion.div>

            {/* Success Panel */}
            <motion.div 
              initial={{ clipPath: 'inset(0 0 100% 0)' }}
              whileInView={{ clipPath: 'inset(0 0 0% 0)' }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "circOut", delay: 0.3 }}
              className="p-8 bg-zinc-950 border border-neonVolt/50 relative overflow-hidden"
            >
              <div className="scanner-line"></div>
              <div className="absolute inset-0 bg-neonVolt/5"></div>
              
              <div className="relative z-10">
                <span className="font-mono text-neonVolt text-[10px] block mb-3 tracking-widest uppercase flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-neonVolt"></span>
                    STATUS: PADRÃO ENGAJE
                </span>
                <div className="text-2xl font-bold uppercase tracking-tight text-white">
                    Autoridade Arquitetada
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gap;