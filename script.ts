
import { Scene } from './types';
import { INITIAL_GAME_STATE } from './data';

export const SCRIPT: Record<string, Scene> = {
  // --- PROLOGUE: The Sunken Island ---
  'prologue_start': {
    id: 'prologue_start',
    background: 'linear-gradient(180deg, #020617 0%, #0f172a 40%, #1e293b 80%, #000000 100%)',
    dialogue: [
      { characterId: 'Narrator', text: { en: "The boat scraped against the black sand. Five of them disembarked into the grey fog.", ru: "Лодка скрежетнула о черный песок. Пятеро высадились в серый туман." } },
      { characterId: 'Kael', text: { en: "Readings are garbage. Compasses are spinning. We are flying blind, Cailin.", ru: "Показания — мусор. Компасы вращаются. Мы идем вслепую, Сайлин." } },
      { characterId: 'Cailin', text: { en: "Logic dictates the source is at the epicenter. We don't need compasses, Kael. We need gravity sensors.", ru: "Логика диктует, что источник в эпицентре. Нам не нужны компасы, Каэль. Нам нужны гравитационные сенсоры." } },
      { characterId: 'Luan', text: { en: "It feels... heavy. Like the air is holding its breath.", ru: "Здесь... тяжело. Словно воздух затаил дыхание." } },
      { characterId: 'Elara', text: { en: "It remembers us. Or... it remembers me.", ru: "Оно помнит нас. Или... оно помнит меня." } },
      { characterId: 'Mewi', text: { en: "Elara is trembling. The resonance affects her differently.", ru: "Элара дрожит. Резонанс влияет на нее иначе." }, isInternal: true },
    ],
    choices: [
      { 
        text: { en: "Calm Elara down.", ru: "Успокоить Элару." }, 
        nextSceneId: 'prologue_elara_interaction', 
        effect: (s) => ({ ...s, resonance: s.resonance + 1, flags: { ...s.flags, helped_elara: true } }) 
      },
      { 
        text: { en: "Order Kael to secure the perimeter.", ru: "Приказать Каэлю проверить периметр." }, 
        nextSceneId: 'prologue_kael_interaction', 
        effect: (s) => ({ ...s, dissonance: s.dissonance + 1, flags: { ...s.flags, commanded_kael: true } }) 
      }
    ]
  },
  'prologue_elara_interaction': {
    id: 'prologue_elara_interaction',
    background: 'linear-gradient(180deg, #020617 0%, #0f172a 40%, #1e293b 80%, #000000 100%)',
    dialogue: [
      { characterId: 'Mewi', text: { en: "Breathe. You survived this place once. You can do it again.", ru: "Дыши. Ты выжила здесь однажды. Ты сможешь снова." } },
      { characterId: 'Elara', text: { en: "I didn't survive, Mewi. I was... leftovers. Be careful of the Echoes.", ru: "Я не выжила, Мьюи. Я была... остатками. Остерегайся Эха." } },
      { characterId: 'Oria', text: { en: "Broken toys are often the sharpest.", ru: "Сломанные игрушки часто самые острые." } },
    ],
    choices: [{ text: { en: "Enter the fog.", ru: "Войти в туман." }, nextSceneId: 'act1_start' }]
  },
  'prologue_kael_interaction': {
    id: 'prologue_kael_interaction',
    background: 'linear-gradient(180deg, #020617 0%, #0f172a 40%, #1e293b 80%, #000000 100%)',
    dialogue: [
      { characterId: 'Kael', text: { en: "Perimeter is fluid. The shadows are moving when I don't look at them. I don't like this, Mewi.", ru: "Периметр нестабилен. Тени двигаются, когда я на них не смотрю. Мне это не нравится, Мьюи." } },
      { characterId: 'Mewi', text: { en: "Keep your finger off the trigger until necessary.", ru: "Держи палец подальше от курка, пока не понадобится." } },
      { characterId: 'Kael', text: { en: "Here? It's always necessary.", ru: "Здесь? Это всегда необходимо." } },
    ],
    choices: [{ text: { en: "Enter the fog.", ru: "Войти в туман." }, nextSceneId: 'act1_start' }]
  },

  // --- ACT I: The Song of Silence ---
  'act1_start': {
    id: 'act1_start',
    background: 'linear-gradient(160deg, #1e293b 0%, #334155 40%, #0f172a 100%)',
    dialogue: [
      { characterId: 'Narrator', text: { en: "The ruins of the observatory loomed ahead. In the center floated the Shard—an Echo Tear.", ru: "Впереди показались руины обсерватории. В центре парил Осколок — Слеза Эха." } },
      { characterId: 'Cailin', text: { en: "It's distorting time. Look at the shadows lag.", ru: "Он искажает время. Смотрите, как отстают тени." } },
      { characterId: 'Kael', text: { en: "It's a threat. I say we destabilize it with a charge. Collapse the structure.", ru: "Это угроза. Я говорю, надо дестабилизировать его зарядом. Обрушить структуру." } },
      { characterId: 'Luan', text: { en: "No! It's singing... don't you hear it?", ru: "Нет! Он поет... разве вы не слышите?" } },
    ],
    choices: [
      { 
        text: { en: "Connect with the Shard (Resonance).", ru: "Связаться с Осколком (Резонанс)." }, 
        nextSceneId: 'act1_vision',
        effect: (s) => ({ ...s, resonance: s.resonance + 2, flags: { ...s.flags, touched_shard: true } }) 
      },
      { 
        text: { en: "Let Kael plant the charge (Aggression).", ru: "Позволить Каэлю установить заряд (Агрессия)." }, 
        nextSceneId: 'act1_explosion',
        effect: (s) => ({ ...s, dissonance: s.dissonance + 2, flags: { ...s.flags, kael_emboldened: true } }) 
      }
    ]
  },
  'act1_vision': {
    id: 'act1_vision',
    background: 'radial-gradient(circle at center, #475569 0%, #1e293b 50%, #000000 100%)',
    dialogue: [
      { characterId: 'Narrator', text: { en: "Mewi touched the light. The world screamed.", ru: "Мьюи коснулась света. Мир закричал." } },
      { characterId: 'System', text: { en: "SYNC ESTABLISHED. MEMORY BLOCK UNLOCKED.", ru: "СИНХРОНИЗАЦИЯ УСТАНОВЛЕНА. БЛОК ПАМЯТИ РАЗБЛОКИРОВАН." } },
      { characterId: 'Elara', text: { en: "You saw it too, didn't you? The city burning underwater.", ru: "Ты тоже это видела, да? Город, горящий под водой." } },
      { characterId: 'Mewi', text: { en: "No... I saw fragments. Lives that aren't ours.", ru: "Нет... я видела фрагменты. Жизни, которые не наши." }, isInternal: true },
    ],
    choices: [
      { text: { en: "Recall Mewi's childhood.", ru: "Вспомнить детство Мьюи." }, nextSceneId: 'act1_flashback_childhood' },
      { text: { en: "Look into Kael's past.", ru: "Заглянуть в прошлое Каэля." }, nextSceneId: 'act1_flashback_kael' }
    ]
  },
  'act1_flashback_childhood': {
    id: 'act1_flashback_childhood',
    background: 'linear-gradient(180deg, #71717a 0%, #27272a 100%)',
    dialogue: [
      { characterId: 'Narrator', text: { en: "Ten years ago. The orphanage window. Rain beating against the glass.", ru: "Десять лет назад. Окно приюта. Дождь барабанит по стеклу." } },
      { characterId: 'Mewi', text: { en: "The noise... why won't it stop? It's inside my head.", ru: "Шум... почему он не прекращается? Он у меня в голове." }, isInternal: true },
      { characterId: 'Narrator', text: { en: "A young Luan sits in the corner, covering his ears, rocking back and forth.", ru: "Маленький Люан сидит в углу, закрыв уши, раскачиваясь взад-вперед." } },
      { characterId: 'Mewi', text: { en: "Luan? Do you hear the song too?", ru: "Люан? Ты тоже слышишь песню?" }, isInternal: true },
      { characterId: 'Luan', text: { en: "It's not a song. It's screaming, Mewi. It wants to hurt us.", ru: "Это не песня. Это крик, Мьюи. Он хочет сделать нам больно." } },
    ],
    choices: [
      { 
        text: { en: "Embrace the sound (It is a gift).", ru: "Принять звук (Это дар)." }, 
        nextSceneId: 'act2_labyrinth',
        effect: (s) => ({ ...s, resonance: s.resonance + 2 }) 
      },
      { 
        text: { en: "Shut it out (It is a curse).", ru: "Заглушить его (Это проклятие)." }, 
        nextSceneId: 'act2_labyrinth',
        effect: (s) => ({ ...s, dissonance: s.dissonance + 1 }) 
      }
    ]
  },
  'act1_flashback_kael': {
    id: 'act1_flashback_kael',
    background: 'linear-gradient(180deg, #451a03 0%, #000000 100%)',
    dialogue: [
      { characterId: 'Narrator', text: { en: "A burning desert battlefield. Kael is younger, his face untouched by scars.", ru: "Горящее поле битвы в пустыне. Каэль моложе, его лицо еще не тронуто шрамами." } },
      { characterId: 'Kael', text: { en: "Command, we can't hold them! I need extraction for the wounded!", ru: "Командование, мы не сдержим их! Мне нужна эвакуация для раненых!" } },
      { characterId: 'System', text: { en: "REQUEST DENIED. PRIORITY: ASSET RETRIEVAL.", ru: "ЗАПРОС ОТКЛОНЕН. ПРИОРИТЕТ: ИЗЪЯТИЕ АКТИВА." } },
      { characterId: 'Kael', text: { en: "I'm not leaving my men behind! I won't do it!", ru: "Я не брошу своих людей! Я не сделаю этого!" } },
      { characterId: 'Narrator', text: { en: "But he did. He survived. They didn't.", ru: "Но он сделал. Он выжил. Они — нет." } },
    ],
    choices: [
      { 
        text: { en: "Understand his fear.", ru: "Понять его страх." }, 
        nextSceneId: 'act2_labyrinth',
        effect: (s) => ({ ...s, resonance: s.resonance + 1, flags: { ...s.flags, understood_kael: true } }) 
      },
      { 
        text: { en: "Judge his cowardice.", ru: "Осудить его трусость." }, 
        nextSceneId: 'act2_labyrinth',
        effect: (s) => ({ ...s, dissonance: s.dissonance + 2 }) 
      }
    ]
  },
  'act1_explosion': {
    id: 'act1_explosion',
    background: 'radial-gradient(circle at center, #7f1d1d 0%, #1e293b 50%, #000000 100%)',
    dialogue: [
      { characterId: 'Narrator', text: { en: "The explosion did not destroy the Shard. It fractured reality nearby.", ru: "Взрыв не уничтожил Осколок. Он расколол реальность поблизости." } },
      { characterId: 'Kael', text: { en: "It barely scratched it! What is this thing made of?", ru: "Даже не поцарапало! Из чего эта штука сделана?" } },
      { characterId: 'Luan', text: { en: "You made it angry! The sound... it's screeching now!", ru: "Ты его разозлил! Звук... теперь он визжит!" } },
      { characterId: 'Oria', text: { en: "Violence begets violence. I like this man.", ru: "Насилие порождает насилие. Мне нравится этот человек." } },
    ],
    choices: [{ text: { en: "Descend into the Labyrinth.", ru: "Спуститься в Лабиринт." }, nextSceneId: 'act2_labyrinth' }]
  },

  // --- ACT II: Labyrinth of Oblivion ---
  'act2_labyrinth': {
    id: 'act2_labyrinth',
    background: 'radial-gradient(circle at center, #1e1b4b 0%, #0f172a 60%, #000000 100%)',
    dialogue: [
      { characterId: 'Narrator', text: { en: "The corridors shifted. Up became down. Kael was separated from the group by a shifting wall.", ru: "Коридоры сдвинулись. Верх стал низом. Каэля отделило от группы сдвинувшейся стеной." } },
      { characterId: 'Kael', text: { en: "Mewi! I'm seeing hostiles! Shadow figures... hundreds of them!", ru: "Мьюи! Вижу врагов! Теневые фигуры... их сотни!" } },
      { characterId: 'Cailin', text: { en: "He's hallucinating. The gas mixture in that sector induces paranoia.", ru: "У него галлюцинации. Смесь газов в том секторе вызывает паранойю." } },
      { characterId: 'Elara', text: { en: "If he fires his weapon in there, he'll breach the hull. We all die.", ru: "Если он откроет огонь, он пробьет корпус. Мы все умрем." } },
    ],
    choices: [
      { 
        text: { en: "Go save Kael (Risk yourself).", ru: "Спасти Каэля (Рискнуть собой)." }, 
        nextSceneId: 'act2_kael_saved',
        effect: (s) => ({ ...s, resonance: s.resonance + 1, flags: { ...s.flags, kael_alive: true } })
      },
      { 
        text: { en: "Prioritize the mission. Leave him.", ru: "Приоритет миссии. Оставить его." }, 
        nextSceneId: 'act2_kael_death',
        effect: (s) => ({ ...s, dissonance: s.dissonance + 2, flags: { ...s.flags, kael_dead: true } })
      }
    ]
  },
  'act2_kael_saved': {
    id: 'act2_kael_saved',
    background: 'radial-gradient(circle at center, #1e1b4b 0%, #0f172a 60%, #000000 100%)',
    dialogue: [
      { characterId: 'Narrator', text: { en: "Mewi dragged Kael out just as he emptied his clip into empty air.", ru: "Мьюи вытащила Каэля как раз в тот момент, когда он выпустил обойму в пустоту." } },
      { characterId: 'Kael', text: { en: "I saw them... they had my face. Why did you come back for me?", ru: "Я видел их... у них было мое лицо. Зачем ты вернулась за мной?" } },
      { characterId: 'Mewi', text: { en: "Because we leave no one behind.", ru: "Потому что мы никого не бросаем." }, isInternal: true },
    ],
    choices: [{ text: { en: "Approach the Gate of Silence.", ru: "Подойти к Вратам Тишины." }, nextSceneId: 'act2_riddle_gate' }]
  },
  'act2_kael_death': {
    id: 'act2_kael_death',
    background: 'radial-gradient(circle at center, #3f0000 0%, #000000 100%)',
    dialogue: [
      { characterId: 'Narrator', text: { en: "Gunshots echoed. Then a scream. Then silence.", ru: "Эхом разнеслись выстрелы. Затем крик. Затем тишина." } },
      { characterId: 'System', text: { en: "LIFE SIGNS TERMINATED: SUBJECT KAEL.", ru: "ЖИЗНЕННЫЕ ПОКАЗАТЕЛИ ПРЕРВАНЫ: СУБЪЕКТ КАЭЛЬ." } },
      { characterId: 'Luan', text: { en: "We... we just let him die? He was calling for help!", ru: "Мы... мы просто дали ему умереть? Он звал на помощь!" } },
      { characterId: 'Cailin', text: { en: "Calculated loss. Proceeding to objective.", ru: "Расчетная потеря. Продолжаем движение к цели." } },
    ],
    choices: [{ text: { en: "Approach the Gate of Silence.", ru: "Подойти к Вратам Тишины." }, nextSceneId: 'act2_riddle_gate' }]
  },

  // --- ACT II: The Riddle (The Gate) ---
  'act2_riddle_gate': {
    id: 'act2_riddle_gate',
    background: 'radial-gradient(circle at center, #000000 0%, #312e81 80%, #000000 100%)',
    dialogue: [
      { characterId: 'Narrator', text: { en: "A massive barrier blocks the path. It is made of pure vibration.", ru: "Огромный барьер преграждает путь. Он создан из чистой вибрации." } },
      { characterId: 'System', text: { en: "COGNITIVE TEST INITIATED. ANSWER TO PROCEED.", ru: "ИНИЦИИРОВАН КОГНИТИВНЫЙ ТЕСТ. ОТВЕТЬТЕ, ЧТОБЫ ПРОДОЛЖИТЬ." } },
      { characterId: 'Oria', text: { en: "A riddle, little one. 'I am broken the moment you name me. I am the canvas of the Song.'", ru: "Загадка, малышка. 'Я разбиваюсь, как только ты назовешь мое имя. Я — холст для Песни.'" } },
      { characterId: 'Oria', text: { en: "What am I? One chance. Fail, and the loop resets.", ru: "Что я? Один шанс. Ошибись, и цикл начнется заново." } }
    ],
    choices: [
      { 
        text: { en: "The Future", ru: "Будущее" }, 
        nextSceneId: 'act2_riddle_fail',
        effect: (s) => ({ ...INITIAL_GAME_STATE }) // Reset Game
      },
      { 
        text: { en: "Silence", ru: "Тишина" }, 
        nextSceneId: 'act3_rift',
        effect: (s) => ({ ...s, resonance: s.resonance + 2 }) // Reward
      },
      { 
        text: { en: "A Secret", ru: "Секрет" }, 
        nextSceneId: 'act2_riddle_fail',
        effect: (s) => ({ ...INITIAL_GAME_STATE }) // Reset Game
      }
    ]
  },
  'act2_riddle_fail': {
    id: 'act2_riddle_fail',
    background: 'repeating-linear-gradient(45deg, #000000, #000000 10px, #3f0000 10px, #3f0000 20px)',
    dialogue: [
      { characterId: 'System', text: { en: "INCORRECT. DISSONANCE CRITICAL.", ru: "НЕВЕРНО. ДИССОНАНС КРИТИЧЕСКИЙ." } },
      { characterId: 'Narrator', text: { en: "The world fractures. The sound tears your memory apart. You are falling backwards through time...", ru: "Мир раскалывается. Звук разрывает твою память на части. Ты падаешь сквозь время назад..." } },
    ],
    choices: [
      { 
        text: { en: "Wake up...", ru: "Проснуться..." }, 
        nextSceneId: 'prologue_start',
        effect: (s) => ({ ...INITIAL_GAME_STATE }) // Ensure clear reset
      }
    ]
  },

  // --- ACT III: Heart of the Rift ---
  'act3_rift': {
    id: 'act3_rift',
    background: 'radial-gradient(circle at center, #172554 0%, #0f172a 40%, #020617 90%)',
    dialogue: [
      { characterId: 'Narrator', text: { en: "The Core. The physics here were shattered. Cailin was obsessively scanning the anomaly.", ru: "Ядро. Физика здесь была разрушена. Сайлин одержимо сканировала аномалию." } },
      { characterId: 'Cailin', text: { en: "The data... it's beautiful. It solves everything. Death is just a data transfer error.", ru: "Данные... они прекрасны. Это решает всё. Смерть — это просто ошибка передачи данных." } },
      { characterId: 'Luan', text: { en: "She's losing it. She's merging with the logic of the Rift.", ru: "Она теряет рассудок. Она сливается с логикой Разлома." } },
    ],
    choices: [
      { 
        text: { en: "Pull her back (Force).", ru: "Оттащить её (Сила)." }, 
        nextSceneId: 'act3_cailin_saved',
        condition: (s) => s.resonance >= 3,
        effect: (s) => ({ ...s, flags: { ...s.flags, cailin_alive: true } })
      },
      { 
        text: { en: "Let her ascend (Observation).", ru: "Позволить ей вознестись (Наблюдение)." }, 
        nextSceneId: 'act3_cailin_lost',
        effect: (s) => ({ ...s, dissonance: s.dissonance + 3, flags: { ...s.flags, cailin_lost: true } })
      },
      {
         text: { en: "Try to reason with her (Logic).", ru: "Попытаться убедить её (Логика)." },
         nextSceneId: 'act3_cailin_fail',
         condition: (s) => s.resonance < 3
      }
    ]
  },
  'act3_cailin_saved': {
    id: 'act3_cailin_saved',
    background: 'radial-gradient(circle at center, #172554 0%, #0f172a 40%, #020617 90%)',
    dialogue: [
      { characterId: 'Mewi', text: { en: "Come back! It's not data, it's a trap!", ru: "Вернись! Это не данные, это ловушка!" } },
      { characterId: 'Cailin', text: { en: "I... I almost saw the equation for the soul. Thank you, Mewi.", ru: "Я... я почти увидела уравнение души. Спасибо, Мьюи." } },
    ],
    choices: [{ text: { en: "Face Oria.", ru: "Встретиться с Ориэй." }, nextSceneId: 'act3_oria_gate' }]
  },
  'act3_cailin_lost': {
    id: 'act3_cailin_lost',
    background: 'radial-gradient(circle at center, #000000 0%, #4c1d95 60%, #000000 100%)',
    dialogue: [
      { characterId: 'Cailin', text: { en: "I see it now. The geometry of eternity...", ru: "Теперь я вижу. Геометрия вечности..." } },
      { characterId: 'Narrator', text: { en: "She dissolved into pixels of blue light. She didn't scream.", ru: "Она растворилась в пикселях синего света. Она не кричала." } },
    ],
    choices: [{ text: { en: "Face Oria.", ru: "Встретиться с Ориэй." }, nextSceneId: 'act3_oria_gate' }]
  },
  'act3_cailin_fail': {
    id: 'act3_cailin_fail',
    background: 'radial-gradient(circle at center, #000000 0%, #4c1d95 60%, #000000 100%)',
    dialogue: [
      { characterId: 'Mewi', text: { en: "Cailin, your readings are wrong!", ru: "Сайлин, твои показания ошибочны!" } },
      { characterId: 'Cailin', text: { en: "No, Mewi. You just can't see the pattern yet.", ru: "Нет, Мьюи. Ты просто пока не видишь узор." } },
      { characterId: 'Narrator', text: { en: "She stepped into the beam and vanished.", ru: "Она шагнула в луч и исчезла." } },
    ],
    choices: [{ text: { en: "Face Oria.", ru: "Встретиться с Ориэй." }, nextSceneId: 'act3_oria_gate' }]
  },
  'act3_oria_gate': {
    id: 'act3_oria_gate',
    background: 'linear-gradient(180deg, #1e1b4b 0%, #000000 100%)',
    dialogue: [
        { characterId: 'Oria', text: { en: "You have walked a path of blood and silence.", ru: "Ты прошла путь крови и тишины." } },
        { characterId: 'Oria', text: { en: "Before the Core accepts you, answer me this. I am the ghost that breathes. I am the scar that sings.", ru: "Прежде чем Ядро примет тебя, ответь. Я — призрак, который дышит. Я — шрам, который поет." } },
        { characterId: 'Oria', text: { en: "I bind the living to the dead. What am I?", ru: "Я связываю живых с мертвыми. Что я?" } },
    ],
    choices: [
        { 
            text: { en: "Gravity", ru: "Гравитация" }, 
            nextSceneId: 'act3_riddle_fail',
            effect: (s) => ({ ...INITIAL_GAME_STATE }) 
        },
        { 
            text: { en: "Memory", ru: "Память" }, 
            nextSceneId: 'finale_start',
            effect: (s) => ({ ...s, resonance: s.resonance + 1 }) 
        },
        { 
            text: { en: "Time", ru: "Время" }, 
            nextSceneId: 'act3_riddle_fail',
            effect: (s) => ({ ...INITIAL_GAME_STATE }) 
        }
    ]
  },
  'act3_riddle_fail': {
    id: 'act3_riddle_fail',
    background: 'repeating-linear-gradient(90deg, #000000, #312e81 50px)',
    dialogue: [
        { characterId: 'Oria', text: { en: "Wrong. You have learned nothing.", ru: "Неверно. Ты ничему не научилась." } },
        { characterId: 'Narrator', text: { en: "Oria snaps her fingers. The resonance unravels you.", ru: "Ориэй щелкает пальцами. Резонанс расщепляет тебя." } }
    ],
    choices: [
        { 
          text: { en: "Try again...", ru: "Попробовать снова..." }, 
          nextSceneId: 'act3_rift', // Soft reset to start of Act 3
          effect: (s) => ({ ...s }) 
        }
    ]
  },

  // --- FINALE: The Last Resonance ---
  'finale_start': {
    id: 'finale_start',
    background: 'radial-gradient(circle at center, #1e1b4b 0%, #172554 40%, #0f172a 100%)',
    dialogue: [
      { characterId: 'Narrator', text: { en: "Mewi stood before the Source. A singing star, trapped in glass.", ru: "Мьюи стояла перед Источником. Поющая звезда, запертая в стекле." } },
      { characterId: 'Oria', text: { en: "This is the Heart. Shatter it, and the Silence ends, but chaos reigns. Tune it, and you become the song, losing yourself.", ru: "Это Сердце. Разбей его, и Тишина закончится, но воцарится хаос. Настрой его, и ты станешь песней, потеряв себя." } },
      { characterId: 'Elara', text: { en: "Please... just make it stop hurting.", ru: "Пожалуйста... просто сделай так, чтобы перестало болеть." } },
    ],
    choices: [
      { 
        text: { en: "Tune the Heart (Sacrifice Self).", ru: "Настроить Сердце (Пожертвовать собой)." }, 
        nextSceneId: 'end_sacrifice'
      },
      { 
        text: { en: "Shatter the Heart (Destroy the Rift).", ru: "Разбить Сердце (Уничтожить Разлом)." }, 
        nextSceneId: 'end_destroy'
      },
      { 
        text: { en: "Harmonize with Oria (Ascend).", ru: "Гармонировать с Ориэй (Вознесение)." }, 
        nextSceneId: 'end_harmony',
        condition: (s) => s.resonance > 4 && s.dissonance < 3
      }
    ]
  },
  'end_sacrifice': {
    id: 'end_sacrifice',
    background: 'linear-gradient(to bottom, #334155 0%, #0f172a 100%)',
    dialogue: [
      { characterId: 'Mewi', text: { en: "The song... it's beautiful now.", ru: "Песня... теперь она прекрасна." }, isInternal: true },
      { characterId: 'Narrator', text: { en: "Mewi became the new anchor. The island rose, silent and safe. Her friends lived, but she was gone.", ru: "Мьюи стала новым якорем. Остров поднялся, тихий и безопасный. Её друзья выжили, но её больше не было." } },
      { characterId: 'System', text: { en: "ENDING A: THE SILENT GUARDIAN", ru: "КОНЦОВКА А: БЕЗМОЛВНЫЙ СТРАЖ" } }
    ],
    choices: [{ text: { en: "Return to Menu", ru: "В меню" }, nextSceneId: 'menu' }]
  },
  'end_destroy': {
    id: 'end_destroy',
    background: 'linear-gradient(to bottom, #450a0a 0%, #1c1917 100%)',
    dialogue: [
      { characterId: 'Narrator', text: { en: "The glass shattered. The shockwave leveled the ruins.", ru: "Стекло разбилось. Ударная волна сравняла руины с землей." } },
      { characterId: 'Oria', text: { en: "Free at last. Chaos is better than stagnation.", ru: "Наконец-то свободна. Хаос лучше, чем застой." } },
      { characterId: 'System', text: { en: "ENDING B: THE BROKEN WORLD", ru: "КОНЦОВКА Б: СЛОМАННЫЙ МИР" } }
    ],
    choices: [{ text: { en: "Return to Menu", ru: "В меню" }, nextSceneId: 'menu' }]
  },
  'end_harmony': {
    id: 'end_harmony',
    background: 'linear-gradient(to bottom, #1e1b4b 0%, #312e81 50%, #0f172a 100%)',
    dialogue: [
      { characterId: 'Mewi', text: { en: "We don't have to fight. We are the music.", ru: "Нам не нужно сражаться. Мы и есть музыка." } },
      { characterId: 'Narrator', text: { en: "Mewi and Oria merged. The Rift expanded, covering the world not in destruction, but in a new, strange dream.", ru: "Мьюи и Ориэй слились. Разлом расширился, накрыв мир не разрушением, а новым, странным сном." } },
      { characterId: 'System', text: { en: "ENDING C: THE LAST RESONANCE", ru: "КОНЦОВКА С: ПОСЛЕДНИЙ РЕЗОНАНС" } }
    ],
    choices: [{ text: { en: "Return to Menu", ru: "В меню" }, nextSceneId: 'menu' }]
  },
};
