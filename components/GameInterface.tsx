
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Scene, Choice, Language, GameState } from '../types';
import { UI_TEXT, CHARACTERS } from '../data';
import { CharacterAvatar } from './Avatars';

const DialogueBox = ({ 
  dialogue, 
  onNext, 
  isTyping, 
  skipTyping,
  lang 
}: { 
  dialogue: Scene['dialogue'][0], 
  onNext: () => void,
  isTyping: boolean,
  skipTyping: () => void,
  lang: Language
}) => {
  const char = CHARACTERS[dialogue.characterId];
  const [displayedText, setDisplayedText] = useState('');
  const text = dialogue.text[lang];

  // Ref to hold the latest skipTyping function to avoid effect re-runs
  const skipTypingRef = useRef(skipTyping);

  useEffect(() => {
    skipTypingRef.current = skipTyping;
  }, [skipTyping]);

  useEffect(() => {
    // If not typing (skipped or finished), show full text immediately
    if (!isTyping) {
        setDisplayedText(text);
        return;
    }

    // Reset text for new typing sequence
    setDisplayedText('');
    
    let i = 0;
    const speed = 25; 
    
    const interval = setInterval(() => {
      i++;
      // Using slice is more robust than concatenation
      setDisplayedText(text.slice(0, i));

      if (i >= text.length) {
        clearInterval(interval);
        // Call callback via ref
        if (skipTypingRef.current) {
            skipTypingRef.current();
        }
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, isTyping]); 

  // Generate stable random particles
  const particles = useMemo(() => {
    return [...Array(8)].map(() => ({
      left: Math.random() * 90 + 5, // 5% to 95%
      delay: Math.random() * 2,
      duration: 3 + Math.random() * 2,
      size: 2 + Math.random() * 3
    }));
  }, []);

  const isInternal = dialogue.isInternal;
  const activeColor = char.id !== 'Narrator' ? char.color : null;

  return (
    <div 
      onClick={isTyping ? skipTyping : onNext}
      className={`
        absolute bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl cursor-pointer
        backdrop-blur-xl border-2 transition-all duration-500 overflow-hidden
        ${isInternal ? 'bg-slate-900/90' : 'bg-black/80'}
      `}
      style={{
        borderColor: activeColor ? activeColor : (isInternal ? '#334155' : 'rgba(22, 78, 99, 0.3)'),
        // Multi-layered neon glow effect
        boxShadow: activeColor 
            ? `0 0 15px ${activeColor}, 0 0 30px ${activeColor}60, 0 0 60px ${activeColor}30` 
            : '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
      }}
    >
      {/* Animated Glow Background - Only for characters */}
      {activeColor && (
        <>
            <div 
                className="absolute inset-0 pointer-events-none animate-pulse transition-all duration-1000"
                style={{
                    boxShadow: `inset 0 0 50px ${activeColor}40`
                }}
            />
            
            {/* Dialogue Particles */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {particles.map((p, i) => (
                    <div 
                        key={i}
                        className="absolute bottom-0 rounded-full opacity-0"
                        style={{
                            width: `${p.size}px`,
                            height: `${p.size}px`,
                            backgroundColor: activeColor,
                            left: `${p.left}%`,
                            boxShadow: `0 0 8px ${activeColor}`,
                            animation: `dialogue-float ${p.duration}s ease-in-out infinite`,
                            animationDelay: `${p.delay}s`
                        }}
                    />
                ))}
            </div>
            {/* Inject local keyframes for these particles */}
            <style dangerouslySetInnerHTML={{__html: `
              @keyframes dialogue-float {
                0% { transform: translateY(10px) scale(0.8); opacity: 0; }
                20% { opacity: 0.8; }
                100% { transform: translateY(-80px) scale(0); opacity: 0; }
              }
            `}} />
        </>
      )}

      <div className="p-6 md:p-8 flex flex-col md:flex-row gap-6 items-center md:items-start relative z-10">
        {/* Character Avatar */}
        {char.id !== 'Narrator' && (
          <div className="relative w-20 h-20 md:w-24 md:h-24 shrink-0 transition-all duration-500 hidden md:block group">
             <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity"></div>
             <CharacterAvatar id={char.id} color={char.color} />
          </div>
        )}
        
        <div className="flex-1 space-y-3 w-full">
          {char.name[lang] && (
            <div className="flex items-center gap-3 mb-2">
               {/* Mobile Avatar (Small) */}
               {char.id !== 'Narrator' && (
                 <div className="md:hidden w-8 h-8">
                   <CharacterAvatar id={char.id} color={char.color} />
                 </div>
               )}
               <span className="font-cinzel text-sm font-bold tracking-[0.2em] uppercase" style={{ color: char.color, textShadow: `0 0 15px ${char.color}` }}>
                 {char.name[lang]}
               </span>
            </div>
          )}
          <div className={`
            text-lg md:text-xl leading-relaxed font-light
            ${isInternal ? 'italic text-slate-400 font-serif' : 'text-slate-100'}
            ${char.id === 'System' ? 'font-mono text-red-500 tracking-widest' : ''}
          `}>
            {displayedText}
            {!isTyping && <span className="animate-pulse ml-2 text-cyan-500 inline-block text-xs">▼</span>}
          </div>
        </div>
      </div>
    </div>
  );
};

const ChoiceMenu = ({ choices, onChoose, lang }: { choices: Choice[], onChoose: (c: Choice) => void, lang: Language }) => {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-20">
      <div className="flex flex-col gap-4 w-full max-w-xl p-4 animate-in slide-in-from-bottom-10 fade-in duration-500">
        {choices.map((choice, idx) => (
          <button
            key={idx}
            onClick={() => onChoose(choice)}
            className="
              group relative px-8 py-6 text-left text-lg font-light tracking-wide
              bg-slate-950/80 border border-slate-800
              hover:border-cyan-400/50 
              text-slate-300 hover:text-white
              transition-all duration-300 shadow-xl overflow-hidden
            "
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-cyan-500 scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-bottom" />
            <span className="relative z-10 font-cinzel flex items-center justify-between">
                {choice.text[lang]}
                <span className="opacity-0 group-hover:opacity-100 transition-opacity text-cyan-400">→</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

const HUD = ({ lang, gameState, onOpenSettings }: { lang: Language, gameState: GameState, onOpenSettings: () => void }) => (
    <div className="absolute top-0 left-0 right-0 p-6 md:p-8 flex justify-between items-start text-[10px] tracking-[0.2em] text-slate-500 z-10 opacity-70 hover:opacity-100 transition-opacity">
    <div className="flex flex-col gap-2">
      <div>
        <div className="uppercase font-bold mb-1 font-cinzel text-slate-400">{UI_TEXT.act[lang]}</div>
        <div className="text-slate-300 font-cinzel drop-shadow-md">{gameState.currentSceneId.split('_')[0].toUpperCase()}</div>
      </div>
    </div>
    
    <div className="flex items-start gap-6">
        {/* Settings Button (In-Game) */}
        <button 
          onClick={onOpenSettings}
          className="text-slate-500 hover:text-cyan-400 transition-colors p-2"
          aria-label="Open Settings"
        >
           <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
             <circle cx="12" cy="12" r="3"></circle>
             <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
           </svg>
        </button>
    </div>
  </div>
);

export const GameInterface = ({
    currentScene,
    gameState,
    dialogueIndex,
    isTyping,
    lang,
    onNext,
    onSkip,
    onChoice,
    onOpenSettings
}: {
    currentScene: Scene,
    gameState: GameState,
    dialogueIndex: number,
    isTyping: boolean,
    lang: Language,
    onNext: () => void,
    onSkip: () => void,
    onChoice: (c: Choice) => void,
    onOpenSettings: () => void
}) => {
    const currentDialogue = currentScene.dialogue[dialogueIndex];
    const isChoiceTime = dialogueIndex >= currentScene.dialogue.length;

    return (
        <div className="animate-in fade-in duration-1000 w-full h-full relative">
            {/* Atmosphere Overlays */}
            <div className="absolute inset-0 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
            
            <HUD lang={lang} gameState={gameState} onOpenSettings={onOpenSettings} />

            {/* Main Content Area */}
            {!isChoiceTime && currentDialogue ? (
            <DialogueBox 
                dialogue={currentDialogue} 
                onNext={onNext}
                isTyping={isTyping}
                skipTyping={onSkip}
                lang={lang}
            />
            ) : (
            <ChoiceMenu 
                choices={currentScene.choices.filter(c => !c.condition || c.condition(gameState))} 
                onChoose={onChoice}
                lang={lang} 
            />
            )}
        </div>
    );
}
