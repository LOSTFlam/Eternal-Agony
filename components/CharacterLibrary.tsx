
import React, { useState } from 'react';
import { Language, CharacterId } from '../types';
import { CHARACTERS, UI_TEXT } from '../data';
import { MenuButton } from './CommonUI';
import { CharacterAvatar } from './Avatars';

export const CharacterLibrary = ({ 
  onBack, 
  lang, 
  opacity 
}: { 
  onBack: () => void, 
  lang: Language, 
  opacity: number 
}) => {
  const [selectedId, setSelectedId] = useState<CharacterId>('Mewi');
  
  // Filter out system characters for the library list
  const libraryCharacters = Object.values(CHARACTERS).filter(c => 
    c.id !== 'Narrator' && c.id !== 'System'
  );

  const selectedChar = CHARACTERS[selectedId];

  return (
    <div 
      className="absolute inset-0 flex flex-col items-center justify-center bg-[#020617] text-slate-200 z-50 transition-opacity duration-1000"
      style={{ opacity }}
    >
      {/* Background Ambience */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-indigo-950/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-cyan-950/20 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 w-full max-w-6xl h-[80vh] flex flex-col md:flex-row gap-8 p-6 animate-in fade-in zoom-in-95 duration-700">
        
        {/* Left Column: List */}
        <div className="w-full md:w-1/3 flex flex-col gap-4 border-r border-slate-800/50 pr-6">
           <h2 className="font-cinzel text-2xl mb-4 tracking-[0.2em] text-cyan-100/80 uppercase border-b border-slate-800 pb-4">
             {UI_TEXT.library[lang]}
           </h2>
           <div className="flex flex-col gap-2 overflow-y-auto pr-2">
             {libraryCharacters.map((char) => (
               <button
                 key={char.id}
                 onClick={() => setSelectedId(char.id)}
                 className={`
                   group relative px-6 py-4 text-left transition-all duration-300 border border-transparent
                   ${selectedId === char.id 
                     ? 'bg-slate-800/60 border-cyan-900/50 text-cyan-200 shadow-[0_0_15px_rgba(6,182,212,0.1)]' 
                     : 'hover:bg-slate-900/40 hover:text-slate-300 text-slate-500'}
                 `}
               >
                 <span className="relative z-10 font-cinzel tracking-widest font-bold text-sm uppercase">
                    {char.name[lang]}
                 </span>
                 {selectedId === char.id && (
                   <div className="absolute left-0 top-0 bottom-0 w-1 bg-cyan-500 animate-pulse" />
                 )}
               </button>
             ))}
           </div>
           
           <div className="mt-auto pt-8">
              <MenuButton onClick={onBack} theme="cyan">
                 {UI_TEXT.back[lang]}
              </MenuButton>
           </div>
        </div>

        {/* Right Column: Detail View */}
        <div className="flex-1 relative bg-slate-950/40 border border-slate-800 backdrop-blur-sm p-8 flex flex-col items-center justify-center text-center overflow-hidden">
           
           {/* Animated Background for Card */}
           <div className="absolute inset-0 bg-gradient-to-br from-transparent via-slate-900/50 to-transparent" />
           
           {/* Character Avatar (Large) */}
           <div className="relative w-48 h-48 mb-8 transition-all duration-700 animate-in fade-in zoom-in-50" key={selectedChar.id + '-avatar'}>
              <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent rounded-full blur-2xl opacity-50"></div>
              <CharacterAvatar id={selectedChar.id} color={selectedChar.color} />
           </div>

           {/* Text Info */}
           <div className="relative z-10 w-full max-w-lg space-y-4" key={selectedChar.id + '-text'}>
              <h1 className="font-cinzel text-4xl md:text-5xl font-bold tracking-[0.2em] uppercase drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]" style={{ color: selectedChar.color }}>
                {selectedChar.name[lang]}
              </h1>
              
              <div className="flex items-center justify-center gap-4">
                 <div className="h-[1px] w-12 bg-slate-700" />
                 <span className="font-mono text-xs tracking-[0.3em] uppercase text-slate-500">
                    {selectedChar.role?.[lang]}
                 </span>
                 <div className="h-[1px] w-12 bg-slate-700" />
              </div>

              <p className="font-lato font-light text-lg md:text-xl leading-relaxed text-slate-300 mt-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
                "{selectedChar.description?.[lang]}"
              </p>
           </div>
        </div>

      </div>
    </div>
  );
};
