import React from 'react';
import { Logo } from './ui/Logo';
import { Link, useNavigate } from 'react-router-dom';

export const Footer = () => {
  const navigate = useNavigate();
  return (
    <footer className="bg-[#3b2e25] text-white py-16 border-t border-white/5 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          
          <div className="bg-white w-20 h-24 flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow duration-300">
               <Logo className="h-14 w-auto text-[#3d3126]" />
          </div>

          <nav className="flex flex-wrap justify-center gap-6 md:gap-12">
            {['Produtos', 'Sobre', 'Contato'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="text-base md:text-xl font-normal text-[#e6dfd7] hover:text-white transition-colors tracking-wide"
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="text-[#9ca3af] text-sm md:text-base font-light tracking-wide opacity-80 flex flex-col items-center md:items-end">
            <span>&copy; 2026 Ale Terços. Todos os direitos reservados.</span>
            <button onClick={() => navigate('/login')} className="text-[10px] mt-2 opacity-50 hover:opacity-100 uppercase tracking-widest">
              Area Restrita
            </button>
          </div>
          
        </div>
      </div>
    </footer>
  );
};