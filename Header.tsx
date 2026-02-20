import React, { useState, useEffect } from 'react';
import { Product, MediaItem } from '../types';

export const ProductModal = ({ product, onClose }: { product: Product; onClose: () => void }) => {
  // Migração/Fallback: Se não houver media, usa images e image
  let media: MediaItem[] = product.media && product.media.length > 0 
    ? [...product.media] 
    : (product.images && product.images.length > 0 
        ? product.images.map(url => ({ type: 'image', url }))
        : [{ type: 'image', url: product.image }]
      );

  // Reordenar para que a principal fique em primeiro lugar no carrossel do catálogo
  if (product.image && media.length > 1) {
    const principalIdx = media.findIndex(m => m.url === product.image);
    if (principalIdx > 0) {
      const [principal] = media.splice(principalIdx, 1);
      media.unshift(principal);
    }
  }

  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [startPos, setStartPos] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);

  const nextMedia = () => {
    setCurrentMediaIndex((prev) => (prev + 1) % media.length);
  };

  const prevMedia = () => {
    setCurrentMediaIndex((prev) => (prev - 1 + media.length) % media.length);
  };

  const handleDragStart = (clientX: number) => {
    setIsDragging(true);
    setStartPos(clientX);
    setDragOffset(0);
  };

  const handleDragMove = (clientX: number) => {
    if (!isDragging) return;
    const diff = clientX - startPos;
    setDragOffset(diff);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    const movedBy = dragOffset;
    if (movedBy < -50) {
       nextMedia();
    } else if (movedBy > 50) {
       prevMedia();
    }
    setDragOffset(0);
  };

  const onMouseDown = (e: React.MouseEvent) => { e.preventDefault(); handleDragStart(e.clientX); }
  const onMouseMove = (e: React.MouseEvent) => handleDragMove(e.clientX);
  const onMouseUp = () => handleDragEnd();
  const onMouseLeave = () => { if(isDragging) handleDragEnd(); };
  const onTouchStart = (e: React.TouchEvent) => handleDragStart(e.touches[0].clientX);
  const onTouchMove = (e: React.TouchEvent) => handleDragMove(e.touches[0].clientX);
  const onTouchEnd = () => handleDragEnd();

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const timer = setTimeout(() => setIsVisible(true), 10); 
    return () => {
      document.body.style.overflow = 'auto';
      clearTimeout(timer);
    };
  }, []);

  const handleClose = () => {
      setIsVisible(false);
      setTimeout(onClose, 700); 
  }

  // Helper to check if URL is a YouTube video
  const getYoutubeId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  // Define a mensagem do WhatsApp baseada se tem preço ou não
  const whatsappMessage = product.priceOnRequest 
    ? `Olá, gostaria de consultar o preço do produto: ${product.name}`
    : `Olá, gostaria de saber mais sobre o produto: ${product.name}`;

  return (
    <div className={`fixed inset-0 z-[60] flex items-center justify-center p-4 transition-opacity duration-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={handleClose}></div>

      <div 
        className={`relative bg-[#f8f5f2] rounded-[24px] md:rounded-[32px] overflow-hidden shadow-2xl w-full max-w-[900px] flex flex-col md:flex-row transform transition-all duration-700 cubic-bezier(0.16, 1, 0.3, 1) ${isVisible ? 'scale-100 translate-y-0 opacity-100' : 'scale-95 translate-y-8 opacity-0'}`}
        style={{ minHeight: '500px', maxHeight: '90vh' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div 
            className="w-full md:w-1/2 relative bg-[#eceae6] group h-[350px] sm:h-[450px] md:h-auto select-none"
        >
           {/* Carousel de Mídias */}
           <div 
             className="h-full w-full overflow-hidden cursor-grab active:cursor-grabbing"
             onMouseDown={onMouseDown}
             onMouseMove={onMouseMove}
             onMouseUp={onMouseUp}
             onMouseLeave={onMouseLeave}
             onTouchStart={onTouchStart}
             onTouchMove={onTouchMove}
             onTouchEnd={onTouchEnd}
           >
              <div className="flex h-full w-full" style={{ transform: `translateX(calc(-${currentMediaIndex * 100}% + ${dragOffset}px))`, transition: isDragging ? 'none' : 'transform 0.5s ease-out' }}>
                {media.map((item, index) => (
                   <div key={index} className="w-full h-full flex-shrink-0 relative">
                      {item.type === 'image' ? (
                        <img src={item.url} alt={`${product.name} - View ${index + 1}`} className="w-full h-full object-cover pointer-events-none" draggable={false} />
                      ) : (
                        <div className="w-full h-full bg-black flex items-center justify-center">
                           {getYoutubeId(item.url) ? (
                             <iframe 
                                className="w-full h-full"
                                src={`https://www.youtube.com/embed/${getYoutubeId(item.url)}?autoplay=0`}
                                title="YouTube video player"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                             ></iframe>
                           ) : (
                             <video 
                                controls 
                                className="w-full h-full object-contain"
                                src={item.url}
                             >
                               Seu navegador não suporta vídeos.
                             </video>
                           )}
                        </div>
                      )}
                   </div>
                ))}
              </div>
           </div>

           {media.length > 1 && (
             <>
               <button onClick={(e) => { e.stopPropagation(); prevMedia(); }} className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-sm text-[#3d3126] transition-all z-10">
                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
               </button>
               <button onClick={(e) => { e.stopPropagation(); nextMedia(); }} className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-sm text-[#3d3126] transition-all z-10">
                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
               </button>
               
               <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-1.5 z-10">
                 {media.map((_, idx) => (
                   <button key={idx} onClick={(e) => { e.stopPropagation(); setCurrentMediaIndex(idx); }} className={`w-1.5 h-1.5 rounded-full transition-colors shadow-sm ${idx === currentMediaIndex ? 'bg-white' : 'bg-white/40 hover:bg-white/80'}`} />
                 ))}
               </div>
             </>
           )}
        </div>

        <div className="w-full md:w-1/2 p-6 md:p-12 flex flex-col justify-center relative bg-[#f8f5f2] overflow-y-auto">
          <button onClick={handleClose} className="absolute top-4 right-4 md:top-6 md:right-6 text-[#9ca3af] hover:text-[#3d3126] transition-colors p-2 z-20">
             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>

          <div className="flex flex-col h-full justify-center">
             <span className="text-[10px] font-bold tracking-[0.2em] text-[#9ca3af] uppercase mb-2 md:mb-3 block">{product.category}</span>
             <h2 className="text-[28px] md:text-[34px] font-serif font-bold text-[#3d3126] mb-3 md:mb-4 leading-tight">{product.name}</h2>
             <p className="text-[#594a3c] text-sm leading-relaxed mb-6 md:mb-8 font-light opacity-80">{product.description}<br/><br/>Peça confeccionada com materiais de alta qualidade e acabamento impecável.</p>
             
             <div className="text-[28px] md:text-[32px] font-bold text-[#3d3126] mb-6 md:mb-8">
                {product.priceOnRequest ? (
                    <span className="text-lg md:text-xl text-[#8c7b6d] uppercase tracking-wider font-light">Sob Consulta</span>
                ) : (
                    product.price
                )}
             </div>
             
             <a href={`https://wa.me/5547996057445?text=${encodeURIComponent(whatsappMessage)}`} target="_blank" rel="noopener noreferrer" className="w-full bg-[#e3d5c5] hover:bg-[#d6c4b0] text-[#4a3b2a] font-medium py-3 md:py-3.5 px-6 rounded-lg transition-all duration-300 text-center flex items-center justify-center gap-2 mb-4 text-sm">
               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>
               {product.priceOnRequest ? 'Consultar Preço' : 'Comprar via WhatsApp'}
             </a>
             <p className="text-[10px] text-[#9ca3af] text-center font-normal">Entre em contato para mais informações sobre<br/> disponibilidade e entrega.</p>
          </div>
        </div>
      </div>
    </div>
  );
};