import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Conceito', href: '#conceito' },
    { name: 'O Modelo', href: '#modelo' },
    { name: 'Diferenciais', href: '#diferenciais' },
    { name: 'Soluções', href: '#solucoes' },
  ];

  return (
    <header className="fixed top-0 w-full z-[100] glass-header h-20 transition-all duration-500">
      <nav className="container mx-auto px-6 h-full flex items-center justify-between">
        {/* Logo */}
        <div className="text-lg font-black tracking-tighter cursor-pointer">
          ENGAJE<span className="text-neonVolt">.</span>
        </div>

        {/* Desktop Nav */}
        <ul className="hidden md:flex gap-8 text-[10px] font-mono tracking-[0.3em] uppercase text-zinc-500">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a href={link.href} className="hover:text-neonVolt transition-colors duration-300">
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <div className="hidden md:block">
          <a href="https://wa.me/27997049566" target="_blank" rel="noopener noreferrer" className="border border-neonVolt text-neonVolt px-6 py-2 text-[10px] font-black uppercase tracking-widest hover:bg-neonVolt hover:text-black transition-all duration-300 inline-block">
            Falar com Consultor
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden z-50 text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu Overlay */}
        <div className={`fixed inset-0 bg-industrial/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center gap-8 transition-transform duration-500 ease-out md:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="font-mono text-xl tracking-[0.2em] uppercase hover:text-neonVolt transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="https://wa.me/27997049566"
            target="_blank" rel="noopener noreferrer"
            onClick={() => setIsMobileMenuOpen(false)}
            className="mt-8 border border-neonVolt text-neonVolt px-8 py-4 text-xs font-black uppercase tracking-widest hover:bg-neonVolt hover:text-black transition-all"
          >
            Falar com Consultor
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Header;