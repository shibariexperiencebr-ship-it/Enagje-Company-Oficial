import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

const FinalCTA = () => {
  return (
    <section className="py-20 px-6 bg-zinc-950 border-t border-zinc-900">
      <div className="container mx-auto max-w-4xl text-center">
        <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black tracking-tighter mb-6"
        >
            Vamos limpar sua <br/>
            <span className="text-neonVolt">vitrine hoje?</span>
        </motion.h2>
        
        <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-zinc-400 text-lg mb-12 max-w-2xl mx-auto"
        >
            O primeiro passo para a sua nova Arquitetura Comercial não custa nada. Solicite um Diagnóstico de Vitrine e descubra onde sua presença digital está falhando.
        </motion.p>

        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
        >
            <a 
                href="https://wa.me/27997049566"
                target="_blank" rel="noopener noreferrer"
                className="bg-[#25D366] text-white px-8 py-5 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-[#20bd5a] hover:scale-105 transition-all flex items-center gap-3 mx-auto shadow-[0_0_20px_rgba(37,211,102,0.3)] w-fit"
            >
                <MessageCircle size={20} />
                Quero meu diagnóstico agora
            </a>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;