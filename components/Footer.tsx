import React from 'react';

const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-zinc-900 bg-industrial text-zinc-600 font-mono text-[10px] tracking-widest uppercase">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
        <div>
            <div className="text-white font-bold mb-2">Engaje Company</div>
            <div>Consultoria de Engenharia Comercial Digital</div>
            <div className="mt-1">Curitiba - PR</div>
        </div>
        
        <div>
            © 2026 Engaje Company. Todos os direitos reservados.
        </div>

        <div className="flex gap-8 md:pr-24">
          <a href="https://instagram.com/engajecompany" target="_blank" rel="noopener noreferrer" className="hover:text-neonVolt transition-colors">Instagram</a>
          <a href="#" className="hover:text-neonVolt transition-colors">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;