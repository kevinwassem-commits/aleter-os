import React, { useState } from 'react';

export const Hero = () => {
  const [bgImage, setBgImage] = useState("https://images.unsplash.com/photo-1769435783970-e09c9ec125b3?q=80&w=1760&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D");

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative min-h-[600px] h-[85vh] md:h-screen w-full flex items-center overflow-hidden bg-[#fdf9f5]">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={bgImage} 
          alt="Terço Background" 
          className="w-full h-full object-cover opacity-60 md:opacity-75 transition-opacity duration-700"
          onError={() => {
            setBgImage("https://images.unsplash.com/photo-1601121869875-d144e1d6d2b3?q=80&w=1920&auto=format&fit=crop");
          }}
        />
        {/* Gradient Overlay for Fade Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#fdf9f5] via-[#fdf9f5]/80 md:via-[#fdf9f5]/60 to-transparent"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10 pt-10 md:pt-20">
        <div className="max-w-3xl">
          <h2 className="text-[10px] md:text-xs font-bold tracking-[0.2em] text-[#8c7b6d] uppercase mb-3 md:mb-4 fade-up visible font-sans">
            Feitos com fé e amor
          </h2>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-[#594031] mb-4 md:mb-6 leading-tight fade-up visible" style={{ transitionDelay: '100ms' }}>
            Ale Terços
          </h1>
          
          <p className="text-base md:text-lg text-[#594a3c] leading-relaxed max-w-lg mb-6 md:mb-8 fade-up visible font-light" style={{ transitionDelay: '200ms' }}>
            Cada terço é cuidadosamente confeccionado à mão, unindo beleza e devoção em peças exclusivas para sua oração.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 fade-up visible" style={{ transitionDelay: '300ms' }}>
            <button 
              onClick={() => scrollToSection('produtos')}
              className="px-6 md:px-7 py-3 bg-[#e1c9a9] text-[#594031] text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] rounded-full hover:bg-[#594031] hover:text-[#fdf9f5] transition-all duration-300 shadow-sm hover:shadow-md min-w-[150px]"
            >
              Ver Catálogo
            </button>
            <button 
              onClick={() => scrollToSection('sobre')}
              className="px-6 md:px-7 py-3 border border-[#e1c9a9] text-[#594031] text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] rounded-full hover:bg-[#594031] hover:text-[#fdf9f5] transition-all duration-300 shadow-sm hover:shadow-md min-w-[150px]"
            >
              Nossa História
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};