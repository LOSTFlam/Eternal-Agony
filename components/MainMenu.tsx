
import React from 'react';
import { Language } from '../types';
import { UI_TEXT } from '../data';
import { RainEffect, FogEffect, MelodyParticles, TextSparks } from './VisualEffects';
import { MenuButton } from './CommonUI';

const MelodyTitle = ({ text }: { text: string }) => {
  const letters = text.split('');
  
  return (
    <div className="relative inline-block text-center z-20">
      <h1 className="font-cinzel text-5xl md:text-7xl lg:text-9xl font-bold tracking-[0.15em] whitespace-nowrap drop-shadow-[0_0_15px_rgba(6,182,212,0.3)]">
        {letters.map((char, i) => (
          <span 
            key={i} 
            className="inline-block relative animate-letter-flicker text-slate-200"
            style={{ 
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </h1>
      {/* Subtle Glow Behind */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-24 blur-3xl bg-cyan-900/30 -z-10 animate-pulse-slow"></div>
    </div>
  );
};

export const MainMenu = ({ 
  onPlay,
  onContinue,
  hasSave, 
  onSettings,
  onLibrary, 
  lang, 
  opacity 
}: { 
  onPlay: () => void,
  onContinue: () => void,
  hasSave: boolean, 
  onSettings: () => void,
  onLibrary: () => void,
  lang: Language, 
  opacity: number 
}) => {
  
  return (
    <div 
      className="absolute inset-0 flex flex-col items-center justify-center bg-[#020617] text-slate-200 z-50 transition-opacity duration-1000 overflow-hidden"
      style={{ opacity }}
    >
      {/* BACKGROUND LAYER (Static) */}
      <div className="absolute inset-0 -z-20">
        <div className="absolute inset-0 bg-slate-950">
           {/* Abstract Ruins / Shapes */}
          <div className="absolute bottom-0 left-[-10%] w-[60%] h-[40%] bg-slate-900/50 blur-[100px] rounded-full mix-blend-screen" />
          <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-950/40 blur-[120px] rounded-full mix-blend-screen" />
          <div className="absolute top-[40%] left-[30%] w-[40%] h-[20%] bg-cyan-950/20 blur-[80px]" />
        </div>
      </div>
      
      {/* ATMOSPHERE LAYER */}
      <div className="absolute inset-0 -z-10">
        <FogEffect />
        <RainEffect />
        <MelodyParticles />
      </div>

      {/* CONTENT LAYER */}
      <div className="relative z-10 flex flex-col items-center gap-16 w-full max-w-5xl px-4">
        {/* Title Section */}
        <div className="relative text-center space-y-6 animate-in fade-in slide-in-from-top-10 duration-1000 w-full flex flex-col items-center">
          
          {/* Main Title Container */}
          <div className="relative inline-block py-8">
            {/* Removed toUpperCase() to allow Title Case */}
            <MelodyTitle text={UI_TEXT.title[lang]} />
            
             {/* Additional Particles closer to text */}
             <TextSparks width="110%" />
          </div>

          {/* Subtitle */}
          <div className="flex items-center justify-center gap-6 mt-4 opacity-90">
            <div className="h-[1px] w-12 md:w-32 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
            {/* Removed uppercase class */}
            <h2 className="font-cinzel text-sm md:text-xl tracking-[0.4em] text-cyan-100/80 text-center drop-shadow-md">
              {UI_TEXT.subtitle[lang]}
            </h2>
            <div className="h-[1px] w-12 md:w-32 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-5 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300">
          {hasSave && (
            <MenuButton onClick={onContinue} theme="cyan">
              {UI_TEXT.continue[lang]}
            </MenuButton>
          )}
          <MenuButton onClick={onPlay} theme={hasSave ? 'purple' : 'cyan'}>
            {UI_TEXT.play[lang]}
          </MenuButton>
          <MenuButton onClick={onLibrary} theme="purple">
            {UI_TEXT.library[lang]}
          </MenuButton>
          <MenuButton onClick={onSettings} theme="purple">
            {UI_TEXT.settings[lang]}
          </MenuButton>
        </div>
      </div>
      
      {/* Footer */}
      <div className="absolute bottom-8 text-[10px] text-slate-500 tracking-[0.3em] font-mono opacity-60">
        {UI_TEXT.version[lang]}
      </div>
    </div>
  );
};
