import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Layout, Clock, Activity } from 'lucide-react';

const MetricCard = ({ label, value, icon: Icon, delay }: { label: string, value: string, icon: any, delay: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay }}
    className="bg-deepGray border border-zinc-800/50 p-8 hover:border-neonVolt/30 transition-colors duration-500 group"
  >
    <div className="flex justify-between items-start mb-4">
      <span className="text-neonVolt font-mono text-sm tracking-widest">{label}</span>
      <Icon className="text-zinc-600 group-hover:text-neonVolt transition-colors" size={20} />
    </div>
    <div className="text-4xl md:text-5xl font-bold font-mono text-white group-hover:text-glow transition-all">
      {value}
    </div>
  </motion.div>
);

const Performance = () => {
  return (
    <section id="performance" className="py-32 bg-zinc-950 border-y border-zinc-900 relative">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
        
        {/* Content */}
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 mb-6">
            <div className="w-2 h-2 bg-neonVolt rounded-full animate-pulse"></div>
            <span className="font-mono text-xs text-neonVolt tracking-widest uppercase">Core Web Vitals</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-8 leading-tight">
            Velocidade é a nova <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neonVolt to-white">
              moeda de troca.
            </span>
          </h2>
          
          <p className="text-zinc-400 text-lg leading-relaxed mb-8 max-w-xl">
            Sites lentos são punidos pelo Google e ignorados por clientes premium. 
            Nossa metodologia proprietária elimina gargalos de renderização, garantindo 
            que seu ativo digital performe como uma máquina industrial.
          </p>

          <ul className="space-y-4 font-mono text-sm text-zinc-500 mb-10">
            <li className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 bg-zinc-700"></span>
              Otimização de Critical Rendering Path
            </li>
            <li className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 bg-zinc-700"></span>
              Compressão de Assets Next-Gen (WebP/AVIF)
            </li>
            <li className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 bg-zinc-700"></span>
              CDN Edge Caching Global
            </li>
          </ul>
        </motion.div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <MetricCard label="LCP (Load)" value="0.8s" icon={Clock} delay={0.2} />
          <MetricCard label="CLS (Shift)" value="0.00" icon={Layout} delay={0.3} />
          <MetricCard label="TBT (Blocking)" value="<50ms" icon={Activity} delay={0.4} />
          <MetricCard label="SEO Score" value="100" icon={Zap} delay={0.5} />
        </div>

      </div>
    </section>
  );
};

export default Performance;