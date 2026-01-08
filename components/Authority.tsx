import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, BarChart3, Globe } from 'lucide-react';

const Authority = () => {
  return (
    <section id="authority" className="py-32 bg-industrial px-6">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-black tracking-tighter mb-6"
          >
            AUTORIDADE <span className="text-zinc-700">DIGITAL</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-zinc-400 text-lg"
          >
            Não basta ser rápido. É preciso ser relevante. Estruturamos a semântica do seu site para que o Google entenda quem manda no seu nicho.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: ShieldCheck,
              title: "Validação Semântica",
              desc: "Implementação rigorosa de Schema.org e JSON-LD para que os algoritmos de busca compreendam sua entidade comercial."
            },
            {
              icon: Globe,
              title: "Domínio Territorial",
              desc: "Estratégias de SEO Local e Google Meu Negócio para capturar a demanda de alta intenção na sua região."
            },
            {
              icon: BarChart3,
              title: "Dados Estruturados",
              desc: "Arquitetura da informação desenhada para snippets ricos, aumentando o CTR mesmo antes do clique."
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group p-8 border border-zinc-800 bg-deepGray hover:bg-zinc-900 transition-colors duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-[2px] bg-neonVolt transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              
              <div className="w-12 h-12 bg-zinc-800 rounded-sm flex items-center justify-center mb-6 text-white group-hover:text-neonVolt group-hover:bg-black transition-all">
                <item.icon size={24} />
              </div>
              
              <h3 className="text-xl font-bold font-sans mb-4 text-white group-hover:text-neonVolt transition-colors">{item.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Authority;