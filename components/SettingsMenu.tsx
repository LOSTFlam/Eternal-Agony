
import React, { useRef, useState, useEffect } from 'react';
import { Language } from '../types';
import { UI_TEXT } from '../data';
import { MenuButton } from './CommonUI';

export const SettingsMenu = ({ 
  onBack, 
  lang, 
  setLang, 
  opacity,
  volume,
  setVolume,
  onUploadAudio,
  currentTrackName,
  onSaveGame,
  onLoadGame,
  nickname,
  setNickname,
  avatar,
  setAvatar
}: { 
  onBack: () => void, 
  lang: Language, 
  setLang: (l: Language) => void, 
  opacity: number,
  volume: number,
  setVolume: (v: number) => void,
  onUploadAudio: (file: File) => void,
  currentTrackName: string | null,
  onSaveGame: () => boolean,
  onLoadGame: () => boolean,
  nickname: string,
  setNickname: (n: string) => void,
  avatar: string | null,
  setAvatar: (a: string) => void
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onUploadAudio(file);
    }
  };

  const handleAvatarChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
        // Convert to Base64 to store in state/localStorage
        const reader = new FileReader();
        reader.onloadend = () => {
            setAvatar(reader.result as string);
        };
        reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    const success = onSaveGame();
    setStatusMsg(success ? UI_TEXT.game_saved[lang] : "Error");
  };

  const handleLoad = () => {
    const success = onLoadGame();
    if (success) {
      setStatusMsg(UI_TEXT.game_loaded[lang]);
    } else {
      setStatusMsg(UI_TEXT.no_save[lang]);
    }
  };

  useEffect(() => {
    if (statusMsg) {
        const timer = setTimeout(() => setStatusMsg(null), 2000);
        return () => clearTimeout(timer);
    }
  }, [statusMsg]);

  return (
    <div 
      className="absolute inset-0 flex flex-col items-center justify-center z-50 transition-opacity duration-500 overflow-y-auto"
      style={{ opacity }}
    >
       {/* Modal Overlay */}
       <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={onBack} />
       
       <div className="relative z-10 p-4 w-[90%] max-w-2xl animate-in zoom-in-95 duration-500 my-auto">
        {/* Card Container */}
        <div className="relative overflow-hidden bg-slate-900/95 border border-slate-700/50 shadow-2xl p-8 md:p-10">
          {/* Glow Effects */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
          <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />
  
          <div className="relative z-20 flex flex-col items-center gap-6">
            <h2 className="font-cinzel text-3xl tracking-[0.3em] text-center text-slate-200 drop-shadow-lg mb-2">
              {UI_TEXT.settings[lang].toUpperCase()}
            </h2>

            {/* Account Section */}
            <div className="flex flex-col w-full gap-4 pb-6 border-b border-slate-800/50 items-center">
                <span className="font-cinzel text-lg tracking-widest text-slate-400 text-center">{UI_TEXT.account[lang]}</span>
                
                <div className="flex items-center gap-6 w-full justify-center">
                    {/* Avatar Circle */}
                    <div className="relative group">
                        <div 
                            className="w-20 h-20 rounded-full border-2 border-slate-600 overflow-hidden shadow-[0_0_15px_rgba(0,0,0,0.5)] group-hover:border-cyan-400 transition-colors cursor-pointer flex items-center justify-center bg-slate-950"
                            onClick={() => avatarInputRef.current?.click()}
                        >
                            {avatar ? (
                                <img src={avatar} alt="Avatar" className="w-full h-full object-cover" />
                            ) : (
                                <span className="font-cinzel text-2xl text-slate-600 group-hover:text-cyan-400">?</span>
                            )}
                        </div>
                        <input 
                            type="file" 
                            accept="image/*" 
                            ref={avatarInputRef} 
                            onChange={handleAvatarChange} 
                            className="hidden" 
                        />
                        {/* Hover hint */}
                        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap font-mono tracking-wider">
                            {UI_TEXT.upload_avatar[lang].toUpperCase()}
                        </div>
                    </div>

                    {/* Nickname Input */}
                    <div className="flex flex-col gap-1">
                        <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">{UI_TEXT.nickname[lang]}</label>
                        <input 
                            type="text"
                            value={nickname}
                            onChange={(e) => setNickname(e.target.value)}
                            className="bg-transparent border-b border-slate-600 text-slate-200 font-cinzel text-xl tracking-wide py-1 focus:outline-none focus:border-cyan-500 transition-colors w-48 text-center"
                            placeholder={UI_TEXT.guest[lang]}
                        />
                    </div>
                </div>
            </div>
            
            {/* System Section (Save/Load) */}
            <div className="flex flex-col w-full gap-4 pb-6 border-b border-slate-800/50 items-center">
                 <div className="flex justify-center gap-4 w-full">
                    <button 
                        onClick={handleSave}
                        className="flex-1 py-3 border border-cyan-800/50 bg-cyan-950/20 text-cyan-200 font-cinzel text-sm tracking-widest hover:bg-cyan-900/40 hover:border-cyan-500 transition-all"
                    >
                        {UI_TEXT.save_game[lang].toUpperCase()}
                    </button>
                    <button 
                        onClick={handleLoad}
                        className="flex-1 py-3 border border-purple-800/50 bg-purple-950/20 text-purple-200 font-cinzel text-sm tracking-widest hover:bg-purple-900/40 hover:border-purple-500 transition-all"
                    >
                        {UI_TEXT.load_game[lang].toUpperCase()}
                    </button>
                 </div>
                 <div className={`h-6 text-xs font-mono tracking-widest transition-opacity duration-300 ${statusMsg ? 'opacity-100 text-green-400' : 'opacity-0'}`}>
                    {statusMsg || '...'}
                 </div>
            </div>

            {/* Language Section */}
            <div className="flex flex-col w-full gap-4 pb-6 border-b border-slate-800/50">
              <span className="font-cinzel text-lg tracking-widest text-slate-400 text-center">{UI_TEXT.language[lang]}</span>
              
              <div className="flex justify-center gap-4">
                <button 
                  onClick={() => setLang('en')}
                  className={`
                    relative px-6 py-3 transition-all duration-300 font-cinzel text-sm tracking-widest border
                    ${lang === 'en' 
                      ? 'border-cyan-500/50 text-cyan-300 bg-cyan-950/30 shadow-[0_0_15px_rgba(6,182,212,0.2)]' 
                      : 'border-transparent text-slate-600 hover:text-slate-400 hover:border-slate-700'}
                  `}
                >
                  ENGLISH
                </button>
                
                <button 
                  onClick={() => setLang('ru')}
                  className={`
                    relative px-6 py-3 transition-all duration-300 font-cinzel text-sm tracking-widest border
                    ${lang === 'ru' 
                      ? 'border-cyan-500/50 text-cyan-300 bg-cyan-950/30 shadow-[0_0_15px_rgba(6,182,212,0.2)]' 
                      : 'border-transparent text-slate-600 hover:text-slate-400 hover:border-slate-700'}
                  `}
                >
                  РУССКИЙ
                </button>
              </div>
            </div>

            {/* Audio Section */}
            <div className="flex flex-col w-full gap-6 pb-6 border-b border-slate-800/50">
              <span className="font-cinzel text-lg tracking-widest text-slate-400 text-center">{UI_TEXT.music[lang]}</span>
              
              {/* File Upload */}
              <div className="flex flex-col items-center gap-2">
                 <input 
                   type="file" 
                   accept=".mp3, .wav, audio/*" 
                   ref={fileInputRef} 
                   onChange={handleFileChange}
                   className="hidden" 
                 />
                 <button 
                   onClick={() => fileInputRef.current?.click()}
                   className="px-6 py-2 border border-slate-600 text-slate-300 font-cinzel text-xs tracking-widest hover:border-cyan-500 hover:text-cyan-400 transition-colors"
                 >
                   {UI_TEXT.upload[lang].toUpperCase()}
                 </button>
                 <span className="text-xs font-mono text-slate-500 truncate max-w-full">
                   {currentTrackName || UI_TEXT.no_track[lang]}
                 </span>
              </div>

              {/* Volume Slider */}
              <div className="flex flex-col items-center w-full gap-2 px-8">
                 <div className="flex justify-between w-full text-xs font-cinzel text-slate-500">
                    <span>-</span>
                    <span>{UI_TEXT.volume[lang]}</span>
                    <span>+</span>
                 </div>
                 <input 
                   type="range" 
                   min="0" 
                   max="1" 
                   step="0.01"
                   value={volume}
                   onChange={(e) => setVolume(parseFloat(e.target.value))}
                   className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                 />
              </div>
            </div>
  
            <MenuButton onClick={onBack} theme="cyan">
              {UI_TEXT.back[lang]}
            </MenuButton>
          </div>
        </div>
      </div>
    </div>
  );
};
