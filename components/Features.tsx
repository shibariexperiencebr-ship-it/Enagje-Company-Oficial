import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Lock, Timer } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Camera,
      title: "Captura da Essência Real",
      desc: "Proibimos imagens genéricas de bancos de dados. Enviamos profissionais à sua sede para capturar sua estrutura, equipe e autoridade reais."
    },
    {
      icon: Lock,
      title: "Exclusividade de Vizinhança",
      desc: "Não atendemos seu concorrente. Garantimos exclusividade no seu nicho em um raio de 3km para que você seja a única autoridade local protegida."
    },
    {
      icon: Timer,
      title: "Entrega Implacável",
      desc: "Seu projeto é uma obra técnica. Cumprimos o prazo de 7 dias úteis após a captura, sem exceções."
    }
  ];

  return (
    <section id="modelo" className="py-20 px-6 bg-zinc-950 relative overflow-hidden">
      {/* Circuit Background */}
      <div className="absolute inset-0 circuit-bg opacity-20 pointer-events-none"></div>

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16">
            <span className="font-mono text-xs text-zinc-500 tracking-[0.4em] uppercase">Processo Industrial</span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter mt-4 text-white uppercase">
                A Jornada da <span className="text-neonVolt">Autoridade</span>
            </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              className="p-10 border border-zinc-800 bg-industrial/80 backdrop-blur-sm hover:border-zinc-700 transition-all duration-500 group text-center flex flex-col items-center relative overflow-hidden"
            >
              {/* Premium Icon Container */}
              <div className="relative mb-8 group-hover:scale-105 transition-transform duration-500">
                  {/* Outer Glow */}
                  <div className="absolute inset-0 bg-neonVolt/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Main Shape */}
                  <div className="w-20 h-20 bg-zinc-900 border border-zinc-700 relative z-10 flex items-center justify-center rotate-3 group-hover:rotate-0 transition-all duration-300 shadow-2xl backdrop-blur-sm">
                      {/* Inner Detail */}
                      <div className="absolute inset-1 border border-zinc-800/50"></div>
                      <div className="absolute -top-1 -right-1 w-2 h-2 bg-zinc-800"></div>
                      <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-zinc-800"></div>
                      
                      <feature.icon className="text-zinc-400 group-hover:text-neonVolt transition-colors relative z-20" size={32} strokeWidth={1.5} />
                  </div>
              </div>
              
              <h3 className="text-xl font-bold mb-4 uppercase text-white group-hover:text-neonVolt transition-colors">
                {feature.title}
              </h3>
              <p className="text-zinc-500 text-sm leading-relaxed max-w-sm">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;