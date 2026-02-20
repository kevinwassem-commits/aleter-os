import React, { useState, useEffect, useRef } from 'react';
import { FadeInSection } from './ui/FadeInSection';

const ABOUT_SLIDES = [
  "https://images.unsplash.com/photo-1769285353453-c86fdef1d4cb?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Hands
  "https://images.unsplash.com/photo-1769285353444-3aec8be9b116?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Pink
  "https://images.unsplash.com/photo-1769285353487-f0e009ab6979?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Pearl
  "https://images.unsplash.com/photo-1769285353636-ece7caa20b76?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Kids
  "https://images.unsplash.com/photo-1769285353450-cddbdf3d371d?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"  // Silver
];

const AboutCarousel = () => {
  const extendedSlides = [
    ABOUT_SLIDES[ABOUT_SLIDES.length - 1],
    ...ABOUT_SLIDES,
    ABOUT_SLIDES[0]
  ];

  const [currentIndex, setCurrentIndex] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isTransitionEnabled, setIsTransitionEnabled] = useState(true);
  
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const transitionRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const startX = useRef<number | null>(null);
  const isAnimatingRef = useRef(false);

  const handleNext = () => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    setCurrentIndex((prev) => prev + 1);
    setTimeout(() => {
        isAnimatingRef.current = false;
    }, 750);
  };

  const handlePrev = () => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    setCurrentIndex((prev) => prev - 1);
    setTimeout(() => {
        isAnimatingRef.current = false;
    }, 750);
  };

  const startTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      if (!isAnimatingRef.current) {
          handleNext();
      }
    }, 12000);
  };

  useEffect(() => {
    if (!isPaused && !isDragging) {
        startTimer();
    } else if (timerRef.current) {
        clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, isDragging]);

  useEffect(() => {
    if (currentIndex === extendedSlides.length - 1) {
      transitionRef.current = setTimeout(() => {
        setIsTransitionEnabled(false);
        setCurrentIndex(1);
      }, 700);
    } 
    else if (currentIndex === 0) {
      transitionRef.current = setTimeout(() => {
        setIsTransitionEnabled(false);
        setCurrentIndex(extendedSlides.length - 2);
      }, 700);
    }

    return () => {
      if (transitionRef.current) clearTimeout(transitionRef.current);
    };
  }, [currentIndex, extendedSlides.length]);

  useEffect(() => {
    if (!isTransitionEnabled) {
      const timer = setTimeout(() => {
        setIsTransitionEnabled(true);
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [isTransitionEnabled]);

  const handleDragStart = (clientX: number) => {
      if (isAnimatingRef.current) return;
      setIsPaused(true);
      setIsDragging(true);
      startX.current = clientX;
      setDragOffset(0);
      if (transitionRef.current) clearTimeout(transitionRef.current);
      setIsTransitionEnabled(true);
  };

  const handleDragMove = (clientX: number) => {
      if (!isDragging || startX.current === null) return;
      const diff = clientX - startX.current;
      setDragOffset(diff);
  };

  const handleDragEnd = () => {
      setIsDragging(false);
      setIsPaused(false);
      const threshold = 50;
      if (dragOffset < -threshold) {
          handleNext();
      } else if (dragOffset > threshold) {
          handlePrev();
      } else if (dragOffset !== 0) {
          isAnimatingRef.current = true;
          setTimeout(() => { isAnimatingRef.current = false; }, 750);
      }
      setDragOffset(0);
      startX.current = null;
  };

  const onTouchStart = (e: React.TouchEvent) => handleDragStart(e.touches[0].clientX);
  const onTouchMove = (e: React.TouchEvent) => handleDragMove(e.touches[0].clientX);
  const onTouchEnd = () => handleDragEnd();
  const onMouseDown = (e: React.MouseEvent) => { e.preventDefault(); handleDragStart(e.clientX); };
  const onMouseMove = (e: React.MouseEvent) => handleDragMove(e.clientX);
  const onMouseUp = () => handleDragEnd();
  const onMouseLeave = () => { if (isDragging) handleDragEnd(); };

  const getRealIndex = (idx: number) => {
      if (idx === 0) return ABOUT_SLIDES.length - 1;
      if (idx === extendedSlides.length - 1) return 0;
      return idx - 1;
  };
  const activeDotIndex = getRealIndex(currentIndex);

  return (
    <div 
      className="relative w-full h-full bg-[#eceae6] group select-none overflow-hidden"
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseLeave}
    >
      <div 
        className="flex w-full h-full"
        style={{ 
            transform: `translateX(calc(-${currentIndex * 100}% + ${dragOffset}px))`,
            transition: (isDragging || !isTransitionEnabled) ? 'none' : 'transform 0.7s ease-in-out'
        }}
      >
        {extendedSlides.map((src, index) => (
          <div key={index} className="w-full h-full flex-shrink-0 relative flex items-center justify-center bg-[#eceae6]">
            <img src={src} alt={`Sobre nós slide ${index}`} className="w-full h-full object-contain pointer-events-none" />
          </div>
        ))}
      </div>
      
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10 pointer-events-none" />

      <button onClick={(e) => { e.stopPropagation(); handlePrev(); }} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/40 transition-all z-20 opacity-0 group-hover:opacity-100 duration-300">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
      </button>

      <button onClick={(e) => { e.stopPropagation(); handleNext(); }} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/40 transition-all z-20 opacity-0 group-hover:opacity-100 duration-300">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
      </button>

      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
        {ABOUT_SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={(e) => { 
                e.stopPropagation(); 
                if (isAnimatingRef.current) return;
                setIsTransitionEnabled(true);
                setCurrentIndex(index + 1);
                isAnimatingRef.current = true;
                setTimeout(() => { isAnimatingRef.current = false; }, 750);
                startTimer();
            }}
            className={`transition-all duration-300 rounded-full shadow-sm ${activeDotIndex === index ? "bg-white w-6 h-1.5 opacity-100" : "bg-white/50 w-1.5 h-1.5 hover:bg-white/80"}`}
          />
        ))}
      </div>
    </div>
  );
};

export const About = () => {
  return (
    <section id="sobre" className="py-16 md:py-24 bg-[#fffcf9] scroll-mt-28">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          <div className="w-full lg:w-1/2">
             <FadeInSection>
               <div className="relative rounded-[24px] md:rounded-[32px] overflow-hidden shadow-xl aspect-[4/5] bg-[#eceae6]">
                  <AboutCarousel />
               </div>
             </FadeInSection>
          </div>

          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <FadeInSection>
              <span className="text-[10px] md:text-xs font-bold tracking-[0.2em] text-[#e1c9a9] uppercase mb-3 md:mb-4 block font-sans">
                Nossa História
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-[#594031] mb-6 md:mb-8 leading-tight">
                Levar o amor de Jesus <br className="hidden md:block"/>através das mãos de Maria
              </h2>
              
              <div className="space-y-4 md:space-y-6 text-[#594031] text-base md:text-lg leading-relaxed mb-8 md:mb-10 font-normal">
                <p>
                  Ale terços surgiu de um desejo de evangelizar que brotou em meu coração e que se concretizou na confecção destes terços.
                </p>
                <div className="italic px-4 md:pl-4 md:pr-0 border-l-2 md:border-l-2 border-[#e1c9a9] text-[#594031] font-medium text-left">
                  <p className="mb-2">"O que me impulsiona a ir para o céu é o pensamento de poder acender no amor de Deus uma multidão de almas que o louvarão eternamente."</p>
                  <span className="block text-[10px] md:text-sm font-bold uppercase tracking-wide not-italic text-[#8c7b6d]">- Santa Teresinha do Menino Jesus</span>
                </div>
                <p>
                  Em breve mais novidades por aqui! 🤎
                </p>
              </div>

              <div className="border-t border-[#e1c9a9]/40 pt-8 md:pt-10">
                <div className="grid grid-cols-3 gap-4 md:gap-6">
                  <div className="flex flex-col items-center lg:items-start">
                    <span className="text-2xl md:text-3xl font-serif font-bold text-[#594031] mb-1">500+</span>
                    <span className="text-[8px] md:text-[10px] uppercase tracking-wide text-[#e1c9a9] font-bold leading-tight">Terços confeccionados</span>
                  </div>
                  <div className="flex flex-col items-center lg:items-start">
                    <span className="text-2xl md:text-3xl font-serif font-bold text-[#594031] mb-1">100%</span>
                    <span className="text-[8px] md:text-[10px] uppercase tracking-wide text-[#e1c9a9] font-bold leading-tight">Feitos à mão</span>
                  </div>
                   <div className="flex flex-col items-center lg:items-start">
                    <div className="h-7 md:h-9 flex items-center mb-1 text-[#594031]">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 md:w-7 md:h-7">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                      </svg>
                    </div>
                    <span className="text-[8px] md:text-[10px] uppercase tracking-wide text-[#e1c9a9] font-bold leading-tight">Feitos com amor</span>
                  </div>
                </div>
              </div>

            </FadeInSection>
          </div>
        </div>
      </div>
    </section>
  );
};
