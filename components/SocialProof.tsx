import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
    {
        quote: "A Engaje trouxe a seriedade que nossa sede física já tinha para o ambiente digital. O padrão de entrega é cirúrgico.",
        author: "Carlos Ermano",
        role: "Diretor Executivo",
        company: "Construtora Tomaz Fernandes",
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop"
    },
    {
        quote: "O aumento na qualificação dos leads foi imediato. Paramos de receber curiosos e começamos a fechar com quem valoriza nosso ticket.",
        author: "Dra. Juliana Mello",
        role: "Proprietária",
        company: "Clínica de Estética Integrada Juliana Mello",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop"
    },
    {
        quote: "Eles não apenas fizeram um site, eles entenderam meu modelo de negócio. A exclusividade de área foi decisiva para fecharmos.",
        author: "Roberto Sutz",
        role: "Sócio Fundador",
        company: "J&J Advogados",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
    },
    {
        quote: "Velocidade impressionante. Em 10 dias estávamos com tudo rodando e dominando a busca local.",
        author: "Ricardo Oberth",
        role: "Gerente Geral",
        company: "Felicity Motors",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop"
    }
];

const SocialProof = () => {
  return (
    <section className="py-16 border-b border-zinc-900 bg-industrial">
      <div className="container mx-auto px-6">
        <div className="mb-12 text-center md:text-left">
            <span className="font-mono text-xs text-neonVolt tracking-widest uppercase mb-2 block">
                // PROVA SOCIAL
            </span>
            <h3 className="text-2xl font-black text-white uppercase tracking-tight">
                Quem domina o mercado valida
            </h3>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((item, index) => (
                <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="relative p-6 border border-zinc-800 bg-deepGray/50 hover:bg-deepGray transition-colors flex flex-col justify-between group"
                >
                    <div>
                        <Quote className="text-zinc-800 mb-4 group-hover:text-neonVolt/50 transition-colors" size={24} />
                        <p className="text-zinc-300 text-sm font-light italic mb-8 leading-relaxed">
                            "{item.quote}"
                        </p>
                    </div>

                    <div className="flex items-center gap-4 border-t border-zinc-800/50 pt-4">
                        {/* Avatar Image */}
                        <div className="relative shrink-0">
                            <div className="w-12 h-12 rounded-full overflow-hidden border border-zinc-700 group-hover:border-neonVolt transition-colors">
                                <img 
                                    src={item.image} 
                                    alt={item.author}
                                    className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500"
                                />
                            </div>
                        </div>
                        
                        <div>
                            <p className="font-bold text-white text-xs uppercase tracking-wide">
                                {item.author}
                            </p>
                            <p className="text-[10px] text-zinc-500 uppercase">
                                {item.role}
                            </p>
                            <p className="font-mono text-[9px] text-neonVolt tracking-widest uppercase mt-0.5 break-words line-clamp-1">
                                {item.company}
                            </p>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;