import React from 'react';
import { motion } from 'framer-motion';

const Services = () => {
  const services = [
    {
      subtitle: "Kit Primeiros Socorros (Google)",
      title: "BUSCA LOCAL",
      desc: "Otimização técnica profunda para busca local. Seja encontrado por quem já está procurando pelo seu serviço agora."
    },
    {
      subtitle: "Fachada Digital (Landing Page)",
      title: "VITRINE DE PERFORMANCE",
      desc: "Construção da sua vitrine de alta performance, otimizada para transformar visitantes em agendamentos no WhatsApp."
    },
    {
      subtitle: "Combo Conversão (Ecossistema)",
      title: "TRAÇÃO IMEDIATA",
      desc: "O essencial para visibilidade, autoridade e tração imediata no mercado local."
    }
  ];

  return (
    <section id="solucoes" className="py-20 px-6 bg-surface relative overflow-hidden">
      <div className="container mx-auto max-w-5xl">
        <div className="flex items-center gap-4 mb-12">
          <div className="h-[1px] flex-1 bg-zinc-800"></div>
          <div className="text-center">
            <h2 className="font-bold text-2xl text-white uppercase tracking-tight">Intervenções de Alto Impacto</h2>
            <p className="font-mono text-[10px] text-zinc-500 tracking-[0.2em] uppercase mt-2">
                Ordens de Serviço para resultados imediatos
            </p>
          </div>
          <div className="h-[1px] flex-1 bg-zinc-800"></div>
        </div>

        <div className="space-y-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className="flex flex-col md:flex-row items-center border border-zinc-800 p-8 hover:bg-zinc-900/50 transition-all group cursor-default"
            >
              <div className="flex-1 text-center md:text-left mb-6 md:mb-0">
                <span className="font-mono text-xs text-neonVolt tracking-widest uppercase mb-2 block">
                   {service.subtitle}
                </span>
                <h3 className="text-2xl font-black text-white group-hover:text-neonVolt transition-colors uppercase">
                  {service.title}
                </h3>
                <p className="text-zinc-500 text-sm mt-4 max-w-xl leading-relaxed">
                  {service.desc}
                </p>
              </div>
              <a href="https://wa.me/27997049566" target="_blank" rel="noopener noreferrer" className="px-8 py-3 border border-zinc-700 font-mono text-[10px] uppercase tracking-widest hover:bg-white hover:text-black transition-all whitespace-nowrap inline-block">
                Diagnóstico da minha empresa
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;