import { Concept, RPGClass, RPGSkill, RPGQuest, RPGItem } from '@/types';

// RPG 클래스 정의
export const rpgClasses: RPGClass[] = [
  {
    id: 'warrior',
    name: '전사',
    description: '강력한 근접 공격과 높은 체력을 가진 클래스',
    baseStats: {
      health: 30,
      attack: 8,
      defense: 6,
      speed: 4,
      mana: 10,
    },
    skills: ['power_strike', 'shield_bash', 'battle_cry'],
    equipment: {
      weapon: 'iron_sword',
      armor: 'iron_chestplate',
      accessory: 'strength_ring',
    },
  },
  {
    id: 'mage',
    name: '마법사',
    description: '강력한 마법 공격과 다양한 원소 스킬을 사용하는 클래스',
    baseStats: {
      health: 18,
      attack: 4,
      defense: 3,
      speed: 5,
      mana: 30,
    },
    skills: ['fireball', 'ice_spike', 'lightning_bolt'],
    equipment: {
      weapon: 'blaze_rod',
      armor: 'leather_chestplate',
      accessory: 'mana_crystal',
    },
  },
  {
    id: 'archer',
    name: '궁수',
    description: '원거리 공격과 빠른 이동 속도가 특징인 클래스',
    baseStats: {
      health: 22,
      attack: 7,
      defense: 4,
      speed: 8,
      mana: 15,
    },
    skills: ['rapid_shot', 'poison_arrow', 'eagle_eye'],
    equipment: {
      weapon: 'bow',
      armor: 'chainmail_chestplate',
      accessory: 'speed_boots',
    },
  },
  {
    id: 'healer',
    name: '힐러',
    description: '치유와 버프 스킬로 팀을 지원하는 클래스',
    baseStats: {
      health: 20,
      attack: 3,
      defense: 4,
      speed: 5,
      mana: 35,
    },
    skills: ['heal', 'blessing', 'purify'],
    equipment: {
      weapon: 'golden_sword',
      armor: 'golden_chestplate',
      accessory: 'healing_totem',
    },
  },
  {
    id: 'assassin',
    name: '암살자',
    description: '은신과 치명적인 일격으로 적을 처치하는 클래스',
    baseStats: {
      health: 20,
      attack: 10,
      defense: 2,
      speed: 10,
      mana: 20,
    },
    skills: ['backstab', 'shadow_step', 'smoke_bomb'],
    equipment: {
      weapon: 'iron_sword',
      armor: 'leather_chestplate',
      accessory: 'shadow_cloak',
    },
  },
];

// RPG 스킬 정의
export const rpgSkills: RPGSkill[] = [
  // 전사 스킬
  {
    id: 'power_strike',
    name: '강타',
    description: '강력한 일격으로 대상에게 큰 피해를 입힌다',
    type: 'active',
    damage: 15,
    manaCost: 10,
    cooldown: 5,
    effects: [],
  },
  {
    id: 'shield_bash',
    name: '방패 강타',
    description: '방패로 적을 밀쳐내고 기절시킨다',
    type: 'active',
    damage: 8,
    manaCost: 15,
    cooldown: 8,
    effects: ['stun:2s'],
  },
  {
    id: 'battle_cry',
    name: '전투 함성',
    description: '전투 함성으로 주변 아군의 공격력을 높인다',
    type: 'active',
    manaCost: 20,
    cooldown: 30,
    effects: ['strength:10s:all_allies'],
  },

  // 마법사 스킬
  {
    id: 'fireball',
    name: '파이어볼',
    description: '불덩이를 발사하여 대상에게 화염 피해를 입힌다',
    type: 'active',
    damage: 20,
    manaCost: 15,
    cooldown: 3,
    effects: ['fire:3s'],
  },
  {
    id: 'ice_spike',
    name: '아이스 스파이크',
    description: '얼음 창을 발사하여 대상을 둔화시킨다',
    type: 'active',
    damage: 12,
    manaCost: 12,
    cooldown: 4,
    effects: ['slowness:5s'],
  },
  {
    id: 'lightning_bolt',
    name: '번개',
    description: '하늘에서 번개를 내리쳐 범위 피해를 입힌다',
    type: 'active',
    damage: 25,
    manaCost: 25,
    cooldown: 10,
    effects: [],
  },

  // 궁수 스킬
  {
    id: 'rapid_shot',
    name: '속사',
    description: '빠르게 여러 발의 화살을 발사한다',
    type: 'active',
    damage: 8,
    manaCost: 10,
    cooldown: 5,
    effects: [],
  },
  {
    id: 'poison_arrow',
    name: '독화살',
    description: '독이 묻은 화살을 발사하여 지속 피해를 입힌다',
    type: 'active',
    damage: 6,
    manaCost: 12,
    cooldown: 8,
    effects: ['poison:8s'],
  },
  {
    id: 'eagle_eye',
    name: '매의 눈',
    description: '집중하여 다음 공격의 치명타 확률을 높인다',
    type: 'active',
    manaCost: 15,
    cooldown: 15,
    effects: ['critical_boost:10s'],
  },

  // 힐러 스킬
  {
    id: 'heal',
    name: '치유',
    description: '대상의 체력을 회복시킨다',
    type: 'active',
    manaCost: 15,
    cooldown: 5,
    effects: ['heal:10hp'],
  },
  {
    id: 'blessing',
    name: '축복',
    description: '대상에게 방어력 증가 버프를 부여한다',
    type: 'active',
    manaCost: 20,
    cooldown: 20,
    effects: ['resistance:15s'],
  },
  {
    id: 'purify',
    name: '정화',
    description: '대상의 모든 디버프를 제거한다',
    type: 'active',
    manaCost: 25,
    cooldown: 30,
    effects: ['clear_effects'],
  },

  // 암살자 스킬
  {
    id: 'backstab',
    name: '백스탭',
    description: '뒤에서 공격하여 치명적인 피해를 입힌다',
    type: 'active',
    damage: 30,
    manaCost: 20,
    cooldown: 10,
    effects: [],
  },
  {
    id: 'shadow_step',
    name: '그림자 걸음',
    description: '순간적으로 대상 뒤로 이동한다',
    type: 'active',
    manaCost: 15,
    cooldown: 8,
    effects: ['teleport:behind_target'],
  },
  {
    id: 'smoke_bomb',
    name: '연막탄',
    description: '연막을 터뜨려 자신을 은신시킨다',
    type: 'active',
    manaCost: 20,
    cooldown: 20,
    effects: ['invisibility:5s'],
  },
];

// RPG 퀘스트 정의
export const rpgQuests: RPGQuest[] = [
  {
    id: 'tutorial_quest',
    name: '모험의 시작',
    description: '마을 밖의 좀비 5마리를 처치하세요',
    type: 'main',
    objectives: [
      {
        type: 'kill',
        target: 'zombie',
        count: 5,
        current: 0,
      },
    ],
    rewards: {
      experience: 100,
      items: ['iron_sword'],
      gold: 50,
    },
    prerequisites: [],
  },
  {
    id: 'dungeon_1',
    name: '잊혀진 던전',
    description: '오래된 던전을 탐험하고 보스를 처치하세요',
    type: 'main',
    objectives: [
      {
        type: 'explore',
        target: 'forgotten_dungeon',
        count: 1,
        current: 0,
      },
      {
        type: 'kill',
        target: 'dungeon_boss',
        count: 1,
        current: 0,
      },
    ],
    rewards: {
      experience: 500,
      items: ['enchanted_sword'],
      gold: 200,
    },
    prerequisites: ['tutorial_quest'],
  },
  {
    id: 'collect_herbs',
    name: '약초 수집',
    description: '힐러 NPC를 위해 치유 약초 10개를 수집하세요',
    type: 'side',
    objectives: [
      {
        type: 'collect',
        target: 'healing_herb',
        count: 10,
        current: 0,
      },
    ],
    rewards: {
      experience: 150,
      items: ['healing_potion'],
      gold: 75,
    },
    prerequisites: [],
  },
  {
    id: 'mining_mission',
    name: '광물 채굴',
    description: '철 광석 20개를 채굴하세요',
    type: 'side',
    objectives: [
      {
        type: 'collect',
        target: 'iron_ore',
        count: 20,
        current: 0,
      },
    ],
    rewards: {
      experience: 200,
      items: ['iron_pickaxe'],
      gold: 100,
    },
    prerequisites: [],
  },
  {
    id: 'dragon_slayer',
    name: '드래곤 슬레이어',
    description: '엔더 드래곤을 처치하고 세계를 구하세요',
    type: 'main',
    objectives: [
      {
        type: 'kill',
        target: 'ender_dragon',
        count: 1,
        current: 0,
      },
    ],
    rewards: {
      experience: 5000,
      items: ['dragon_egg', 'legendary_sword'],
      gold: 10000,
    },
    prerequisites: ['dungeon_1'],
  },
];

// RPG 아이템 정의
export const rpgItems: RPGItem[] = [
  {
    id: 'iron_sword_enchanted',
    name: '마법 부여된 철검',
    description: '마법이 깃든 강력한 철검',
    type: 'weapon',
    rarity: 'rare',
    stats: {
      attack: 12,
      critChance: 10,
    },
    effects: ['sharpness:2'],
  },
  {
    id: 'dragon_armor',
    name: '드래곤 갑옷',
    description: '드래곤의 비늘로 만든 전설적인 갑옷',
    type: 'armor',
    rarity: 'legendary',
    stats: {
      defense: 15,
      health: 10,
    },
    effects: ['fire_resistance', 'protection:4'],
  },
  {
    id: 'healing_ring',
    name: '치유의 반지',
    description: '착용자의 체력을 천천히 회복시키는 반지',
    type: 'accessory',
    rarity: 'epic',
    stats: {
      health: 5,
    },
    effects: ['regeneration:1'],
  },
  {
    id: 'mana_potion',
    name: '마나 포션',
    description: '마나를 즉시 회복시키는 포션',
    type: 'consumable',
    rarity: 'common',
    effects: ['restore_mana:20'],
  },
  {
    id: 'strength_elixir',
    name: '힘의 비약',
    description: '일시적으로 공격력을 크게 높여주는 비약',
    type: 'consumable',
    rarity: 'rare',
    effects: ['strength:2:60s'],
  },
];

// RPG 게임 컨셉
export const rpgConcepts: Concept[] = [
  {
    id: 'rpg-fantasy-adventure',
    name: '판타지 어드벤처 RPG',
    description:
      '클래스 시스템, 스킬, 퀘스트가 있는 본격적인 판타지 RPG 맵입니다. 마을에서 시작하여 던전을 탐험하고 보스를 처치하세요.',
    category: 'rpg',
    tags: ['RPG', '판타지', '어드벤처', '퀘스트', '클래스'],
    difficulty: 'hard',
    features: [
      '5가지 클래스 선택',
      '레벨업 시스템',
      '스킬 트리',
      '메인/사이드 퀘스트',
      '던전 탐험',
      '보스 전투',
      'NPC 상점',
      '장비 시스템',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 180,
    playerCount: { min: 1, max: 8 },
  },
  {
    id: 'rpg-dungeon-crawler',
    name: '던전 크롤러',
    description:
      '무작위로 생성되는 던전을 탐험하고 보물을 찾아 탈출하세요. 점점 강해지는 몬스터와 희귀한 아이템이 기다립니다.',
    category: 'rpg',
    tags: ['RPG', '던전', '로그라이크', '보물'],
    difficulty: 'hard',
    features: [
      '무작위 던전 생성',
      '층별 난이도 증가',
      '희귀 아이템 드롭',
      '트랩과 퍼즐',
      '보스방',
      '영구 사망 모드',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 120,
    playerCount: { min: 1, max: 4 },
  },
  {
    id: 'rpg-hero-academy',
    name: '영웅 아카데미',
    description:
      '영웅 양성 학교에 입학하여 다양한 능력을 배우고 성장하세요. 친구들과 함께 시험을 치르고 졸업을 향해 나아갑니다.',
    category: 'rpg',
    tags: ['RPG', '학교', '성장', '훈련'],
    difficulty: 'normal',
    features: [
      '학교 맵 구현',
      '수업 미니게임',
      '시험 퀘스트',
      '동아리 활동',
      '기숙사 시스템',
      '졸업 이벤트',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 100,
    playerCount: { min: 1, max: 20 },
  },
  {
    id: 'rpg-kingdom-builder',
    name: '킹덤 빌더',
    description:
      '작은 마을에서 시작하여 거대한 왕국을 건설하세요. 자원을 모으고, 주민을 관리하고, 적의 침략을 막아야 합니다.',
    category: 'rpg',
    tags: ['RPG', '건설', '경영', '전략'],
    difficulty: 'hard',
    features: [
      '건물 건설 시스템',
      '자원 관리',
      '주민 NPC',
      '세금 및 경제',
      '적 침략 이벤트',
      '외교 시스템',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 200,
    playerCount: { min: 1, max: 10 },
  },
];

export default rpgConcepts;
