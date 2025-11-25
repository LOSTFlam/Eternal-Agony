
export type Language = 'en' | 'ru';
export type View = 'menu' | 'settings' | 'library' | 'game';
export type CharacterId = 'Luan' | 'Cailin' | 'Mewi' | 'Oria' | 'Kael' | 'Elara' | 'Narrator' | 'System';

export type LocalizedString = Record<Language, string>;

export interface Character {
  id: CharacterId;
  name: LocalizedString;
  color: string;
  shape: string;
  role?: LocalizedString;       // New: Character role (e.g. "The Resonator")
  description?: LocalizedString; // New: Lore description
}

export interface GameState {
  currentSceneId: string;
  resonance: number;
  dissonance: number;
  flags: Record<string, boolean>;
  history: string[];
}

export interface Choice {
  text: LocalizedString;
  nextSceneId: string;
  effect?: (state: GameState) => GameState;
  condition?: (state: GameState) => boolean;
}

export interface Scene {
  id: string;
  background: string;
  dialogue: {
    characterId: CharacterId;
    text: LocalizedString;
    isInternal?: boolean;
  }[];
  choices: Choice[];
}
