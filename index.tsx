
import React, { useState, useMemo, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { INITIAL_GAME_STATE } from './data';
import { SCRIPT } from './script';
import { GameState, View, Language, Choice } from './types';
import { MainMenu } from './components/MainMenu';
import { SettingsMenu } from './components/SettingsMenu';
import { CharacterLibrary } from './components/CharacterLibrary';
import { GameInterface } from './components/GameInterface';
import { RainEffect, FogEffect, LabyrinthEffect, RiftChaos, CosmicVoid, MelodyParticles } from './components/VisualEffects';
import { AudioPlayer } from './components/AudioPlayer';

// --- Game Engine ---

const SAVE_KEY = 'ETERNAL_AGONY_SAVE';
const PROFILE_KEY = 'ETERNAL_AGONY_PROFILE';

const App = () => {
  const [view, setView] = useState<View>('menu');
  const [lastView, setLastView] = useState<View>('menu'); // Track where we came from for Settings back button
  const [lang, setLang] = useState<Language>('ru');
  const [gameState, setGameState] = useState<GameState>(INITIAL_GAME_STATE);
  const [dialogueIndex, setDialogueIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  
  // Save Data Existence Check
  const [hasSave, setHasSave] = useState(false);
  
  // Account State
  const [nickname, setNickname] = useState('Guest');
  const [avatar, setAvatar] = useState<string | null>(null);

  // Transition State
  const [transitionOpacity, setTransitionOpacity] = useState(1);

  // Audio State
  const [audioSrc, setAudioSrc] = useState<string | null>(null);
  const [audioVolume, setAudioVolume] = useState<number>(0.3);
  const [trackName, setTrackName] = useState<string | null>(null);

  // Load Profile from LocalStorage on mount
  useEffect(() => {
    const savedProfile = localStorage.getItem(PROFILE_KEY);
    if (savedProfile) {
        try {
            const parsed = JSON.parse(savedProfile);
            if (parsed.nickname) setNickname(parsed.nickname);
            if (parsed.avatar) setAvatar(parsed.avatar);
        } catch (e) {
            console.error("Failed to load profile", e);
        }
    }
    setHasSave(!!localStorage.getItem(SAVE_KEY));
  }, []);

  // Save Profile to LocalStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(PROFILE_KEY, JSON.stringify({ nickname, avatar }));
  }, [nickname, avatar]);

  // Check for save on view changes
  useEffect(() => {
    setHasSave(!!localStorage.getItem(SAVE_KEY));
  }, [view]);

  const handleAudioUpload = (file: File) => {
    // Revoke previous URL to avoid memory leaks if changing tracks
    if (audioSrc) {
        URL.revokeObjectURL(audioSrc);
    }
    const url = URL.createObjectURL(file);
    setAudioSrc(url);
    setTrackName(file.name);
  };

  const transitionTo = (nextView: View, action?: () => void) => {
    setTransitionOpacity(0);
    setTimeout(() => {
      if (action) action();
      setView(nextView);
      setTimeout(() => setTransitionOpacity(1), 100);
    }, 500);
  };

  // --- Save / Load Logic ---
  const saveGame = () => {
    try {
        const data = {
            gameState,
            dialogueIndex,
            // We can add lang/volume if we want to persist settings too
        };
        localStorage.setItem(SAVE_KEY, JSON.stringify(data));
        setHasSave(true);
        return true;
    } catch (e) {
        console.error("Save failed", e);
        return false;
    }
  };

  const loadGame = () => {
    try {
        const raw = localStorage.getItem(SAVE_KEY);
        if (!raw) return false;
        const data = JSON.parse(raw);
        
        transitionTo('game', () => {
            setGameState(data.gameState);
            setDialogueIndex(data.dialogueIndex);
            setIsTyping(true);
        });
        return true;
    } catch (e) {
        console.error("Load failed", e);
        return false;
    }
  };

  const startGame = () => {
    transitionTo('game', () => {
      setGameState(INITIAL_GAME_STATE);
      setDialogueIndex(0);
      setIsTyping(true);
    });
  };

  const openSettings = () => {
    setLastView(view); // Remember if we were in 'menu' or 'game'
    transitionTo('settings');
  };

  const closeSettings = () => {
    transitionTo(lastView);
  };

  const currentScene = SCRIPT[gameState.currentSceneId];

  const handleNextDialogue = () => {
    const isChoiceTime = currentScene && dialogueIndex >= currentScene.dialogue.length;
    if (isChoiceTime) return;
    setDialogueIndex(prev => prev + 1);
    setIsTyping(true);
  };

  const handleChoice = (choice: Choice) => {
    if (choice.nextSceneId === 'menu') {
      transitionTo('menu');
      return;
    }

    let newState = { ...gameState };
    if (choice.effect) {
      newState = choice.effect(newState);
    }
    newState.currentSceneId = choice.nextSceneId;
    newState.history = [...newState.history, gameState.currentSceneId];
    
    setGameState(newState);
    setDialogueIndex(0);
    setIsTyping(true);
  };

  const handleSkip = () => setIsTyping(false);

  // Keyboard Controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (view !== 'game') return;

      // Keys: Space, Enter, ArrowRight
      if ([' ', 'Space', 'Enter', 'ArrowRight'].includes(e.key)) {
        e.preventDefault(); // Prevent scrolling

        const isChoiceTime = currentScene && dialogueIndex >= currentScene.dialogue.length;
        
        // Disable keyboard skip during choices to force user decision
        if (isChoiceTime) return;

        if (isTyping) {
          handleSkip();
        } else {
          handleNextDialogue();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [view, isTyping, dialogueIndex, currentScene]);

  // Background style transition
  const bgStyle = useMemo(() => {
    if (view !== 'game' || !currentScene) return {};
    return {
      background: currentScene.background,
      transition: 'background 2s ease-in-out'
    };
  }, [view, currentScene]);

  // Determine active visual effects based on Scene ID (Act)
  const ActiveVisualEffects = useMemo(() => {
    if (!currentScene) return null;
    const id = currentScene.id;

    // Endings Specifics
    if (id === 'end_sacrifice') {
        return <FogEffect />; // Silence, fading away
    }
    if (id === 'end_destroy') {
        return <RiftChaos />; // Destruction, embers
    }
    if (id === 'end_harmony') {
        return (
            <>
                <CosmicVoid />
                <MelodyParticles />
            </>
        ); // Resonance
    }

    // Prologue & Act 1: Rain & Fog
    if (id.startsWith('prologue') || id.startsWith('act1')) {
      return (
        <>
          <RainEffect />
          <FogEffect />
        </>
      );
    }
    // Act 2: Labyrinth
    if (id.startsWith('act2')) {
      return <LabyrinthEffect />;
    }
    // Act 3: Rift
    if (id.startsWith('act3')) {
      return <RiftChaos />;
    }
    // Finale
    if (id.startsWith('finale')) {
      return <CosmicVoid />;
    }

    // Default fallback
    return <FogEffect />;
  }, [currentScene]);

  return (
    <div 
      className="relative w-full h-screen overflow-hidden select-none text-slate-100 font-lato"
      style={bgStyle}
    >
      <AudioPlayer src={audioSrc} volume={audioVolume} />

      {/* View: Main Menu */}
      {view === 'menu' && (
        <MainMenu 
          onPlay={startGame}
          onContinue={loadGame}
          hasSave={hasSave}
          onLibrary={() => transitionTo('library')}
          onSettings={openSettings} 
          lang={lang} 
          opacity={transitionOpacity}
        />
      )}

      {/* View: Settings */}
      {view === 'settings' && (
        <SettingsMenu 
          onBack={closeSettings} 
          lang={lang} 
          setLang={setLang} 
          opacity={transitionOpacity}
          volume={audioVolume}
          setVolume={setAudioVolume}
          onUploadAudio={handleAudioUpload}
          currentTrackName={trackName}
          onSaveGame={saveGame}
          onLoadGame={loadGame}
          nickname={nickname}
          setNickname={setNickname}
          avatar={avatar}
          setAvatar={setAvatar}
        />
      )}

      {/* View: Library */}
      {view === 'library' && (
        <CharacterLibrary 
          onBack={() => transitionTo('menu')} 
          lang={lang} 
          opacity={transitionOpacity}
        />
      )}

      {/* View: Game */}
      {view === 'game' && currentScene && (
        <>
            {ActiveVisualEffects}
            <GameInterface
                currentScene={currentScene}
                gameState={gameState}
                dialogueIndex={dialogueIndex}
                isTyping={isTyping}
                lang={lang}
                onNext={handleNextDialogue}
                onSkip={handleSkip}
                onChoice={handleChoice}
                onOpenSettings={openSettings}
            />
        </>
      )}
    </div>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);

export default App;
