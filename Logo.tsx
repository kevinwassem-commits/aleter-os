import React, { useState, useRef, useEffect } from 'react';
import { FadeInSection } from './ui/FadeInSection';
import { Phone, MessageCircle, X } from 'lucide-react';

export const ContactSection = () => {
  const [showPhoneOptions, setShowPhoneOptions] = useState(false);
  const phoneCardRef = useRef<HTMLDivElement>(null);

  // Lógica para fechar ao clicar fora
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (phoneCardRef.current && !phoneCardRef.current.contains(event.target as Node)) {
        setShowPhoneOptions(false);
      }
    };

    if (showPhoneOptions) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showPhoneOptions]);

  const whatsappMessage = encodeURIComponent("Olá, vim pelo site Ale Terços e gostaria de mais informações.");

  return (
    <section id="contato" className="py-24 bg-[#fffcf9]">
      <div className="container mx-auto px-6">
        <FadeInSection className="text-center mb-16">
          <span className="text-xs font-bold tracking-[0.2em] text-[#dcc8b0] uppercase mb-4 block">
            Contato
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-[#3d3126] mb-6">
            Vamos conversar?
          </h2>
          <p className="text-[#594a3c] text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Estamos aqui para ajudar você a encontrar as peças perfeitas para o seu espaço. Entre em contato conosco.
          </p>
        </FadeInSection>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
          {/* E-mail */}
          <FadeInSection className="bg-[#fbf7f2] rounded-xl p-4 md:p-10 text-center hover:shadow-sm transition-shadow duration-300 h-48 md:h-64 flex flex-col justify-center items-center">
            <div className="w-10 h-10 md:w-14 md:h-14 mx-auto mb-3 md:mb-6 rounded-full border border-[#e1c9a9]/30 flex items-center justify-center text-[#c5a684]">
              <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
            </div>
            <h3 className="font-serif text-[#3d3126] text-base md:text-xl mb-1 md:mb-2">E-mail</h3>
            <p className="text-[#8c7b6d] font-light text-[10px] md:text-sm truncate w-full px-2">contato@aletercos.com.br</p>
          </FadeInSection>

          {/* Telefone Interativo */}
          <FadeInSection className="h-full">
            <div 
                ref={phoneCardRef}
                className="relative bg-[#fbf7f2] rounded-xl text-center hover:shadow-md transition-all duration-300 h-48 md:h-64 flex flex-col justify-center items-center overflow-hidden group cursor-pointer"
            >
                
                {/* Estado Normal */}
                <div 
                    onClick={() => setShowPhoneOptions(true)}
                    className={`w-full h-full p-4 md:p-10 flex flex-col items-center justify-center transition-all duration-500 ${showPhoneOptions ? 'opacity-0 scale-90 pointer-events-none absolute' : 'opacity-100 scale-100'}`}
                >
                    <div className="w-10 h-10 md:w-14 md:h-14 mx-auto mb-3 md:mb-6 rounded-full border border-[#e1c9a9]/30 flex items-center justify-center text-[#c5a684] group-hover:bg-[#e1c9a9] group-hover:text-[#594031] transition-colors duration-300">
                    <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                    </div>
                    <h3 className="font-serif text-[#3d3126] text-base md:text-xl mb-1 md:mb-2">Telefone</h3>
                    <p className="text-[#8c7b6d] font-light text-[10px] md:text-sm">(47) 99605-7445</p>
                    <span className="mt-2 md:mt-4 text-[8px] md:text-[10px] uppercase tracking-widest text-[#e1c9a9] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                        Clique para opções
                    </span>
                </div>

                {/* Estado Ativo (Opções) */}
                <div className={`absolute inset-0 bg-[#fbf7f2] z-10 flex flex-col items-center justify-center p-4 md:p-6 gap-2 md:gap-3 transition-all duration-500 ${showPhoneOptions ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}>
                    <button 
                        onClick={(e) => { e.stopPropagation(); setShowPhoneOptions(false); }}
                        className="absolute top-2 right-2 text-[#dcc8b0] hover:text-[#594031] transition-colors p-1"
                    >
                        <X size={16} />
                    </button>
                    
                    <h3 className="font-serif text-[#3d3126] text-sm md:text-lg mb-1">Como prefere falar?</h3>
                    
                    <a 
                        href="tel:+5547996057445"
                        className="w-full bg-[#594031] text-[#fdf9f5] py-2 md:py-3 px-2 md:px-4 rounded-lg text-[10px] md:text-sm font-bold uppercase tracking-wider hover:bg-[#3d3126] transition-colors flex items-center justify-center gap-2"
                    >
                        <Phone size={14} /> Ligar
                    </a>
                    
                    <a 
                        href={`https://wa.me/5547996057445?text=${whatsappMessage}`} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-full bg-[#e1c9a9] text-[#594031] py-2 md:py-3 px-2 md:px-4 rounded-lg text-[10px] md:text-sm font-bold uppercase tracking-wider hover:bg-[#d4bca0] transition-colors flex items-center justify-center gap-2"
                    >
                        <MessageCircle size={14} /> WhatsApp
                    </a>
                </div>
            </div>
          </FadeInSection>

          {/* Instagram */}
          <FadeInSection className="h-full">
            <a 
                href="https://instagram.com/alebetoitp" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-[#fbf7f2] rounded-xl p-4 md:p-10 text-center hover:shadow-sm transition-shadow duration-300 h-48 md:h-64 flex flex-col justify-center items-center block w-full group"
            >
                <div className="w-10 h-10 md:w-14 md:h-14 mx-auto mb-3 md:mb-6 rounded-full border border-[#e1c9a9]/30 flex items-center justify-center text-[#c5a684] group-hover:bg-[#e1c9a9] group-hover:text-[#594031] transition-colors duration-300">
                <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" d="M12 16a4 4 0 100-8 4 4 0 000 8z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" d="M17.5 6.5h.01"></path></svg>
                </div>
                <h3 className="font-serif text-[#3d3126] text-base md:text-xl mb-1 md:mb-2">Instagram</h3>
                <p className="text-[#8c7b6d] font-light text-[10px] md:text-sm group-hover:text-[#594031] transition-colors">@alebetoitp</p>
            </a>
          </FadeInSection>

          {/* Localização */}
          <FadeInSection className="bg-[#fbf7f2] rounded-xl p-4 md:p-10 text-center hover:shadow-sm transition-shadow duration-300 h-48 md:h-64 flex flex-col justify-center items-center">
            <div className="w-10 h-10 md:w-14 md:h-14 mx-auto mb-3 md:mb-6 rounded-full border border-[#e1c9a9]/30 flex items-center justify-center text-[#c5a684]">
              <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
            </div>
            <h3 className="font-serif text-[#3d3126] text-base md:text-xl mb-1 md:mb-2">Localização</h3>
            <p className="text-[#8c7b6d] font-light text-[10px] md:text-sm">São Paulo, SP</p>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
};