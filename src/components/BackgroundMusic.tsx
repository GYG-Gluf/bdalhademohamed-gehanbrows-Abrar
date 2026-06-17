import { useState, useRef } from 'react';
import { Music, Pause } from 'lucide-react';

export function BackgroundMusic() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current?.pause();
    } else {
      audioRef.current?.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="fixed bottom-6 left-6 z-50">
      <audio ref={audioRef} loop>
        <source src="/audio/bg-music.mp3" type="audio/mpeg" />
      </audio>
      
      <button
        onClick={togglePlay}
        // زرار مخفي تماماً، بيعتمد بس على الأيقونة الطايرة مع تأثير التكبير والظل الخفيف
        className="group flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]"
        aria-label="Toggle Background Music"
      >
        {isPlaying ? (
          // أيقونة الإيقاف الواضحة
          <Pause 
            className="h-10 w-10 text-[#CFA767] transition-colors group-hover:text-[#b58f4c]" 
            strokeWidth={2} 
          />
        ) : (
          // أيقونة الموسيقى النضيفة (بدون تعبئة تخرب شكلها)
          <Music 
            className="h-10 w-10 text-[#CFA767] transition-colors group-hover:text-[#b58f4c]" 
            strokeWidth={2} 
          />
        )}
      </button>
    </div>
  );
}