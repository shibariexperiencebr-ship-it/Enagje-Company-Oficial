import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Protocol = () => {
  return (
    <section id="protocol" className="py-32 bg-zinc-950 border-t border-zinc-900 px-6 relative overflow-hidden">
      {/* Background Circuit & Accent */}
      <div className="absolute inset-0 circuit-bg opacity-20 pointer-events-none"></div>
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-zinc-900/20 to-transparent pointer-events-none"></div>

      <div className="container mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="font-mono text-neonVolt text-xs tracking-[0.2em] mb-4 block">
                // PRÓXIMO PASSO
              </span>
              <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight text-white">
                O Protocolo de <br />
                <span className="text-zinc-500">Diagnóstico Gratuito</span>
              </h2>
              <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
                Não enviamos orçamentos genéricos. Realizamos uma "autópsia digital" da sua presença atual para identificar os gargalos invisíveis que estão drenando seu faturamento.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-4 text-zinc-300 font-mono text-sm">
                  <div className="w-6 h-6 rounded-full border border-zinc-700 flex items-center justify-center text-neonVolt text-[10px]">01</div>
                  <p>Análise de Core Web Vitals (Mobile & Desktop)</p>
                </div>
                <div className="flex items-center gap-4 text-zinc-300 font-mono text-sm">
                  <div className="w-6 h-6 rounded-full border border-zinc-700 flex items-center justify-center text-neonVolt text-[10px]">02</div>
                  <p>Checklist de Autoridade de Domínio</p>
                </div>
                <div className="flex items-center gap-4 text-zinc-300 font-mono text-sm">
                  <div className="w-6 h-6 rounded-full border border-zinc-700 flex items-center justify-center text-neonVolt text-[10px]">03</div>
                  <p>Plano de Ação Corretiva</p>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="lg:w-1/2 w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-industrial/90 backdrop-blur-sm border border-zinc-800 p-8 md:p-12 relative group"
            >
              <div className="absolute top-0 right-0 p-4 opacity-50">
                <ArrowRight className="text-zinc-700 group-hover:text-neonVolt transition-colors" size={32} />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-2">Solicitar Análise</h3>
              <p className="text-zinc-500 text-sm mb-8 font-mono">Tempo estimado de resposta: 24h</p>

              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-xs font-mono text-zinc-500 mb-2 uppercase tracking-wider">URL do Site Atual</label>
                  <input 
                    type="text" 
                    placeholder="www.suaempresa.com.br"
                    className="w-full bg-zinc-900/50 border border-zinc-800 text-white px-4 py-3 focus:outline-none focus:border-neonVolt focus:bg-zinc-900 transition-all font-mono text-sm"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-zinc-500 mb-2 uppercase tracking-wider">Nome</label>
                    <input 
                      type="text" 
                      placeholder="Seu nome"
                      className="w-full bg-zinc-900/50 border border-zinc-800 text-white px-4 py-3 focus:outline-none focus:border-neonVolt focus:bg-zinc-900 transition-all font-mono text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-zinc-500 mb-2 uppercase tracking-wider">WhatsApp</label>
                    <input 
                      type="text" 
                      placeholder="(00) 00000-0000"
                      className="w-full bg-zinc-900/50 border border-zinc-800 text-white px-4 py-3 focus:outline-none focus:border-neonVolt focus:bg-zinc-900 transition-all font-mono text-sm"
                    />
                  </div>
                </div>

                <button className="w-full bg-white text-black font-black uppercase tracking-[0.2em] py-4 text-xs hover:bg-neonVolt transition-colors duration-300">
                  Gerar Relatório
                </button>
              </form>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Protocol;