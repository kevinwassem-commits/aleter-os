import React, { useState, useRef, useEffect } from 'react';
import { Music, Pause, Play } from 'lucide-react';

export const BackgroundMusic = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  // Substitua a URL abaixo pelo link do arquivo MP3 da música "DNA de Maria"
  // Você pode hospedar o arquivo no seu servidor, ou usar um link público.
  // Coloquei uma música instrumental suave temporária como exemplo.
  const audioUrl = "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lo-fi-chill-medium-version-113527.mp3";
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Configura o volume inicial bem baixinho (10%)
    if (audioRef.current) {
      audioRef.current.volume = 0.1;
    }

    // Tenta iniciar a música automaticamente
    const playAudio = async () => {
      if (audioRef.current) {
        try {
          await audioRef.current.play();
          setIsPlaying(true);
        } catch (error) {
          // Navegadores bloqueiam autoplay sem interação.
          // Adicionamos um ouvinte para tocar no primeiro clique do usuário
          console.log("Autoplay bloqueado pelo navegador. Aguardando interação do usuário.");
          const enableAudio = () => {
            if (audioRef.current) {
                audioRef.current.play()
                    .then(() => setIsPlaying(true))
                    .catch(e => console.error("Erro ao tocar áudio:", e));
                document.removeEventListener('click', enableAudio);
                document.removeEventListener('touchstart', enableAudio);
            }
          };
          document.addEventListener('click', enableAudio);
          document.addEventListener('touchstart', enableAudio);
        }
      }
    };

    playAudio();
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-2 group">
      <audio ref={audioRef} src={audioUrl} loop />
      
      {/* Texto explicativo que aparece no hover (opcional) */}
      <div className={`bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-serif text-[#594031] shadow-sm transition-all duration-300 transform origin-right ${isPlaying ? 'opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0' : 'opacity-100'}`}>
        {isPlaying ? 'DNA de Maria' : 'Tocar Música'}
      </div>

      <button
        onClick={togglePlay}
        className={`w-10 h-10 flex items-center justify-center rounded-full shadow-lg transition-all duration-300 hover:scale-110 ${
          isPlaying 
            ? 'bg-[#e1c9a9]/80 hover:bg-[#e1c9a9] text-[#594031] animate-pulse-slow' 
            : 'bg-[#594031]/80 hover:bg-[#594031] text-[#e1c9a9]'
        }`}
        title={isPlaying ? "Pausar música" : "Tocar música"}
      >
        {isPlaying ? (
          <div className="relative">
             <span className="absolute -top-1 -right-1 flex h-2 w-2">
               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#594031] opacity-75"></span>
               <span className="relative inline-flex rounded-full h-2 w-2 bg-[#594031]"></span>
             </span>
             <Music size={18} />
          </div>
        ) : (
          <Play size={18} className="ml-0.5" />
        )}
      </button>
      
      {/* Estilo para animação suave */}
      <style>{`
        @keyframes pulse-slow {
          0%, 100% { box-shadow: 0 0 0 0px rgba(225, 201, 169, 0.7); }
          50% { box-shadow: 0 0 0 6px rgba(225, 201, 169, 0); }
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s infinite;
        }
      `}</style>
    </div>
  );
};