
import { CharacterId, Character, LocalizedString, GameState } from './types';

export const CHARACTERS: Record<CharacterId, Character> = {
  Luan: { 
    id: 'Luan', 
    name: { en: 'Luan', ru: 'Люан' }, 
    color: '#94a3b8', 
    shape: 'rounded-full border-2 border-slate-400',
    role: { en: 'The Anchor', ru: 'Якорь' },
    description: { 
      en: "Anxious and deeply empathetic, Luan remembers the world before the Silence better than anyone. He is prone to Dissonance because he listens too closely to the ghosts of the past.", 
      ru: "Тревожный и глубоко эмпатичный, Люан помнит мир до Безмолвия лучше всех. Он подвержен Диссонансу, потому что слишком внимательно прислушивается к призракам прошлого." 
    }
  },
  Cailin: { 
    id: 'Cailin', 
    name: { en: 'Cailin', ru: 'Сайлин' }, 
    color: '#67e8f9', 
    shape: 'rotate-45 border-2 border-cyan-400',
    role: { en: 'The Observer', ru: 'Наблюдатель' },
    description: { 
      en: "A pragmatist seeking to map the Rift using logic and science. She believes every phenomenon has a formula, but the sunken island is testing the limits of her rationality.", 
      ru: "Прагматик, стремящийся нанести Разлом на карту с помощью логики и науки. Она верит, что у каждого явления есть формула, но затонувший остров испытывает границы её рациональности." 
    }
  },
  Kael: {
    id: 'Kael',
    name: { en: 'Kael', ru: 'Каэль' },
    color: '#f97316', // Orange
    shape: 'sharp-edges',
    role: { en: 'The Mercenary', ru: 'Наемник' },
    description: {
      en: "Security chief for the expedition. He trusts only his rifle and his instincts. He views the Rift as a hostile entity to be conquered, not understood. His aggression is a mask for fear.",
      ru: "Начальник охраны экспедиции. Доверяет только своей винтовке и инстинктам. Рассматривает Разлом как врага, которого нужно покорить, а не понять. Его агрессия — это маска страха."
    }
  },
  Elara: {
    id: 'Elara',
    name: { en: 'Elara', ru: 'Элара' },
    color: '#818cf8', // Indigo
    shape: 'glitch-form',
    role: { en: 'The Survivor', ru: 'Выжившая' },
    description: {
      en: "Found in a stasis pod from the previous lost expedition. Her memory is fragmented, and she occasionally speaks in a voice that isn't hers. She is already partially attuned to the Rift.",
      ru: "Найдена в стазис-капсуле прошлой, исчезнувшей экспедиции. Её память фрагментирована, и иногда она говорит голосом, который ей не принадлежит. Она уже частично настроена на Разлом."
    }
  },
  Mewi: { 
    id: 'Mewi', 
    name: { en: 'Mewi', ru: 'Мьюи' }, 
    color: '#e2e8f0', 
    shape: 'rounded-t-lg border-b-2 border-white',
    role: { en: 'The Resonator', ru: 'Резонатор' },
    description: { 
      en: "The protagonist. A silent vessel capable of harmonizing with the Rift's frequencies. Her internal monologue reveals a heavy burden: she knows the cost of ending the song.", 
      ru: "Протагонист. Молчаливый сосуд, способный гармонировать с частотами Разлома. Её внутренний монолог раскрывает тяжкую ношу: она знает цену окончания песни." 
    }
  },
  Oria: { 
    id: 'Oria', 
    name: { en: 'Oria', ru: 'Ориэй' }, 
    color: '#f472b6', 
    shape: 'shadow-glow-purple',
    role: { en: 'The Shadow', ru: 'Тень' },
    description: { 
      en: "An enigma manifesting from the high-density dissonance zones. She represents chaos, power, and the temptation to let the world burn for the sake of a new beginning.", 
      ru: "Энигма, проявляющаяся в зонах высокой плотности диссонанса. Она олицетворяет хаос, силу и искушение позволить миру сгореть ради нового начала." 
    }
  },
  Narrator: { id: 'Narrator', name: { en: '', ru: '' }, color: '#64748b', shape: 'hidden' },
  System: { id: 'System', name: { en: 'Rift', ru: 'Разлом' }, color: '#ef4444', shape: 'hidden' },
};

export const UI_TEXT: Record<string, LocalizedString> = {
  title: { en: "Eternal Agony", ru: "Eternal Agony" },
  subtitle: { en: "The Last Resonance", ru: "Последний Резонанс" },
  play: { en: "Play", ru: "Играть" },
  continue: { en: "Continue", ru: "Продолжить" },
  settings: { en: "Settings", ru: "Настройки" },
  library: { en: "Library", ru: "Библиотека" },
  back: { en: "Back", ru: "Назад" },
  language: { en: "Language", ru: "Язык" },
  act: { en: "ACT", ru: "АКТ" },
  resonance: { en: "RESONANCE", ru: "РЕЗОНАНС" },
  version: { en: "v1.1.0 • SYSTEM: EXPANDED", ru: "v1.1.0 • СИСТЕМА: РАСШИРЕНА" },
  music: { en: "Background Music", ru: "Фоновая музыка" },
  upload: { en: "Select File (.mp3/wav)", ru: "Выбрать файл (.mp3/wav)" },
  no_track: { en: "No track selected", ru: "Нет трека" },
  volume: { en: "Volume", ru: "Громкость" },
  save_game: { en: "Save Game", ru: "Сохранить игру" },
  load_game: { en: "Load Game", ru: "Загрузить игру" },
  game_saved: { en: "Progress Saved", ru: "Прогресс сохранен" },
  game_loaded: { en: "Progress Loaded", ru: "Прогресс загружен" },
  no_save: { en: "No Data", ru: "Нет данных" },
  // Account
  account: { en: "Account", ru: "Аккаунт" },
  nickname: { en: "Nickname", ru: "Никнейм" },
  guest: { en: "Guest", ru: "Гость" },
  upload_avatar: { en: "Upload Avatar", ru: "Загрузить Аватар" },
};

export const INITIAL_GAME_STATE: GameState = {
  currentSceneId: 'prologue_start',
  resonance: 0,
  dissonance: 0,
  flags: {},
  history: [],
};
