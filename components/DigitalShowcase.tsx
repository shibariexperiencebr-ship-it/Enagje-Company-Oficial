import React from 'react';
import { motion } from 'framer-motion';
import { Eye, DollarSign, MousePointerClick } from 'lucide-react';

const DigitalShowcase = () => {
  return (
    <section id="conceito" className="py-16 px-6 bg-industrial relative overflow-hidden">
        {/* Background Circuit Pattern (Global CSS class 'circuit-bg' or similar needed, or locally scoped here) */}
        <div className="absolute inset-0 circuit-bg opacity-30 pointer-events-none"></div>
        
        <div className="container mx-auto max-w-6xl relative z-10">
            <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center">
                <motion.div 
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="lg:w-1/2 flex flex-col justify-center"
                >
                    <span className="font-mono text-neonVolt text-xs tracking-[0.2em] mb-4 block">
                        // CONCEITO FUNDAMENTAL
                    </span>
                    <h2 className="text-3xl md:text-5xl font-black mb-4 tracking-tight text-white leading-tight">
                        O que é a <br />
                        <span className="text-zinc-500">Vitrine Digital?</span>
                    </h2>
                    <p className="text-zinc-400 text-base md:text-lg mb-6 leading-relaxed">
                        Sua vitrine digital não é apenas um site ou um perfil no Instagram. É a <strong>extensão 24h da sua empresa</strong>. É onde o seu cliente decide se confia em você antes mesmo de dizer "olá".
                    </p>

                    <div className="p-5 bg-zinc-900/50 border-l-2 border-neonVolt">
                        <p className="text-zinc-300 italic font-light text-sm md:text-base">
                            "Você não teria uma loja física com a fachada quebrada. Por que aceita isso no digital?"
                        </p>
                    </div>
                </motion.div>

                <div className="lg:w-1/2 w-full">
                    <h3 className="font-bold text-white mb-6 uppercase tracking-[0.2em] text-xs pl-1 border-l-2 border-zinc-700">
                        Pilares da Percepção Instantânea
                    </h3>
                    
                    <div className="grid gap-4">
                        {[
                            {
                                icon: Eye,
                                title: "Percepção Instantânea",
                                desc: "Cientificamente, o cérebro humano julga a sua credibilidade nos primeiros 50 milissegundos de contato com o seu negócio. Se sua imagem, oque chamamos de vitrine digital, não impressiona na hora, você perdeu."
                            },
                            {
                                icon: DollarSign,
                                title: "Faturamento Invisível",
                                desc: "Clientes premium pagam mais por segurança. Uma vitrine digital de alta fidelidade pode justificar um ticket alto sem esforço. Sua autoridade fala por si."
                            },
                            {
                                icon: MousePointerClick,
                                title: "Decisão Silenciosa",
                                desc: "Pesquisas mostram que 70% da jornada de compra acontece antes do contato comercial. Sua vitrine vende enquanto você dorme."
                            }
                        ].map((item, index) => (
                            <motion.div 
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                                className="bg-deepGray border border-zinc-800 p-5 flex items-start gap-4 hover:border-neonVolt/30 transition-colors group"
                            >
                                <div className="bg-zinc-900 p-3 rounded-sm text-zinc-500 group-hover:text-neonVolt transition-colors shrink-0">
                                    <item.icon size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-white uppercase tracking-wide text-sm mb-1">{item.title}</h3>
                                    <p className="text-zinc-500 text-xs md:text-sm leading-relaxed">{item.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
};

export default DigitalShowcase;