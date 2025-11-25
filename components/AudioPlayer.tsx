
import React, { useEffect, useRef } from 'react';

export const AudioPlayer = ({ 
  src, 
  volume 
}: { 
  src: string | null; 
  volume: number; 
}) => {
  const audioRef = useRef<HTMLAudioElement>(null);

  // Handle volume updates
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Handle source updates
  useEffect(() => {
    if (audioRef.current && src) {
      audioRef.current.load();
      const playPromise = audioRef.current.play();
      
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.warn("Audio playback failed (autoplay policy?):", error);
        });
      }
    }
  }, [src]);

  if (!src) return null;

  return (
    <audio 
      ref={audioRef} 
      src={src} 
      loop 
      className="hidden" 
    />
  );
};
