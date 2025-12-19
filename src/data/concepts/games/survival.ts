import { Concept } from '@/types';

// 서바이벌 게임 시스템 타입
export interface SurvivalStats {
  hunger: number;
  thirst: number;
  temperature: number;
  sanity: number;
  stamina: number;
}

export interface SurvivalEvent {
  id: string;
  name: string;
  description: string;
  type: 'weather' | 'invasion' | 'disaster' | 'resource' | 'special';
  duration: number;
  effects: string[];
  probability: number;
}

export interface CraftingRecipe {
  id: string;
  name: string;
  description: string;
  materials: Array<{ item: string; count: number }>;
  result: { item: string; count: number };
  craftingTime: number;
  unlockLevel?: number;
}

// 서바이벌 이벤트 정의
export const survivalEvents: SurvivalEvent[] = [
  {
    id: 'blizzard',
    name: '눈보라',
    description: '극심한 눈보라가 몰아칩니다. 체온이 급격히 떨어집니다.',
    type: 'weather',
    duration: 600,
    effects: ['temperature:-20', 'slowness:2', 'blindness'],
    probability: 0.1,
  },
  {
    id: 'heatwave',
    name: '폭염',
    description: '극심한 더위가 찾아왔습니다. 갈증이 빠르게 증가합니다.',
    type: 'weather',
    duration: 480,
    effects: ['temperature:+30', 'thirst_rate:2x', 'exhaustion'],
    probability: 0.1,
  },
  {
    id: 'zombie_horde',
    name: '좀비 습격',
    description: '대규모 좀비 무리가 기지를 습격합니다!',
    type: 'invasion',
    duration: 300,
    effects: ['spawn_zombies:50', 'no_sleep'],
    probability: 0.15,
  },
  {
    id: 'meteor_shower',
    name: '운석 우박',
    description: '작은 운석들이 하늘에서 떨어집니다. 조심하세요!',
    type: 'disaster',
    duration: 180,
    effects: ['falling_blocks', 'fire_spread', 'rare_ore_drop'],
    probability: 0.05,
  },
  {
    id: 'supply_drop',
    name: '보급품 투하',
    description: '하늘에서 보급품이 떨어졌습니다!',
    type: 'resource',
    duration: 60,
    effects: ['spawn_chest', 'beacon_signal'],
    probability: 0.2,
  },
  {
    id: 'blood_moon',
    name: '블러드 문',
    description: '붉은 달이 떴습니다. 몬스터들이 강해지고 더 많이 스폰됩니다.',
    type: 'special',
    duration: 720,
    effects: ['monster_buff:strength', 'spawn_rate:3x', 'no_sleep'],
    probability: 0.08,
  },
  {
    id: 'trader_visit',
    name: '상인 방문',
    description: '떠돌이 상인이 근처에 나타났습니다.',
    type: 'special',
    duration: 1200,
    effects: ['spawn_trader', 'special_trades'],
    probability: 0.15,
  },
  {
    id: 'earthquake',
    name: '지진',
    description: '땅이 흔들립니다! 구조물에 주의하세요.',
    type: 'disaster',
    duration: 60,
    effects: ['screen_shake', 'block_fall', 'cave_reveal'],
    probability: 0.05,
  },
];

// 크래프팅 레시피
export const survivalRecipes: CraftingRecipe[] = [
  {
    id: 'water_filter',
    name: '정수기',
    description: '오염된 물을 깨끗한 물로 정화합니다',
    materials: [
      { item: 'sand', count: 4 },
      { item: 'gravel', count: 2 },
      { item: 'charcoal', count: 1 },
      { item: 'glass_bottle', count: 1 },
    ],
    result: { item: 'water_filter', count: 1 },
    craftingTime: 10,
    unlockLevel: 1,
  },
  {
    id: 'campfire_kit',
    name: '캠프파이어 키트',
    description: '어디서든 불을 피울 수 있는 휴대용 키트',
    materials: [
      { item: 'stick', count: 4 },
      { item: 'coal', count: 2 },
      { item: 'flint', count: 1 },
    ],
    result: { item: 'campfire_kit', count: 1 },
    craftingTime: 5,
    unlockLevel: 1,
  },
  {
    id: 'medical_kit',
    name: '의료 키트',
    description: '부상을 치료하고 상태이상을 해제합니다',
    materials: [
      { item: 'paper', count: 4 },
      { item: 'spider_eye', count: 1 },
      { item: 'glistering_melon_slice', count: 1 },
      { item: 'honey_bottle', count: 1 },
    ],
    result: { item: 'medical_kit', count: 1 },
    craftingTime: 15,
    unlockLevel: 3,
  },
  {
    id: 'sleeping_bag',
    name: '침낭',
    description: '야외에서 잠을 잘 수 있습니다 (스폰 포인트 변경 안 됨)',
    materials: [
      { item: 'wool', count: 6 },
      { item: 'leather', count: 3 },
      { item: 'string', count: 4 },
    ],
    result: { item: 'sleeping_bag', count: 1 },
    craftingTime: 20,
    unlockLevel: 2,
  },
  {
    id: 'reinforced_walls',
    name: '강화 벽',
    description: '좀비의 공격을 견딜 수 있는 강화된 벽',
    materials: [
      { item: 'iron_ingot', count: 4 },
      { item: 'cobblestone', count: 8 },
      { item: 'obsidian', count: 1 },
    ],
    result: { item: 'reinforced_wall', count: 4 },
    craftingTime: 30,
    unlockLevel: 5,
  },
  {
    id: 'signal_flare',
    name: '신호탄',
    description: '하늘에 신호를 보내 구조를 요청하거나 위치를 표시합니다',
    materials: [
      { item: 'gunpowder', count: 3 },
      { item: 'paper', count: 1 },
      { item: 'glowstone_dust', count: 2 },
    ],
    result: { item: 'signal_flare', count: 3 },
    craftingTime: 10,
    unlockLevel: 4,
  },
];

// 서바이벌 게임 컨셉
export const survivalConcepts: Concept[] = [
  {
    id: 'survival-zombie-apocalypse',
    name: '좀비 아포칼립스',
    description:
      '좀비로 가득한 세계에서 살아남으세요. 배고픔, 갈증, 체온을 관리하며 안전한 기지를 건설해야 합니다. 밤에는 더 강력한 좀비들이 출몰합니다.',
    category: 'survival',
    tags: ['서바이벌', '좀비', '기지건설', '생존'],
    difficulty: 'hard',
    features: [
      '배고픔/갈증/체온 시스템',
      '좀비 웨이브',
      '기지 건설',
      '자원 수집',
      '크래프팅 시스템',
      '랜덤 이벤트',
      '세이프존',
      'PvE/PvP 모드',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 150,
    playerCount: { min: 1, max: 16 },
  },
  {
    id: 'survival-island',
    name: '무인도 서바이벌',
    description:
      '작은 무인도에 표류했습니다. 제한된 자원으로 생존하고 탈출 방법을 찾아야 합니다. 낚시, 사냥, 농사로 식량을 확보하세요.',
    category: 'survival',
    tags: ['서바이벌', '무인도', '탈출', '자원관리'],
    difficulty: 'normal',
    features: [
      '섬 생존',
      '뗏목 건설',
      '낚시 시스템',
      '날씨 시스템',
      '탈출 미션',
      '섬 탐험',
      '동굴 탐험',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 100,
    playerCount: { min: 1, max: 8 },
  },
  {
    id: 'survival-winter',
    name: '동토의 생존자',
    description:
      '영하 40도의 극한 환경에서 살아남으세요. 체온 관리가 핵심이며, 눈보라와 야생동물의 위협을 극복해야 합니다.',
    category: 'survival',
    tags: ['서바이벌', '동토', '체온', '극한환경'],
    difficulty: 'hard',
    features: [
      '체온 시스템',
      '모닥불 생존',
      '눈보라 이벤트',
      '사냥 시스템',
      '따뜻한 옷 크래프팅',
      '동상 메커니즘',
      '오로라 이벤트',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 120,
    playerCount: { min: 1, max: 10 },
  },
  {
    id: 'survival-post-war',
    name: '포스트 아포칼립스',
    description:
      '핵전쟁 이후의 황폐한 세계. 방사능 지역을 피하고, 살아남은 자들과 협력하거나 경쟁하며 새로운 문명을 건설하세요.',
    category: 'survival',
    tags: ['서바이벌', '핵전쟁', '방사능', '문명건설'],
    difficulty: 'hard',
    features: [
      '방사능 시스템',
      '폐허 탐험',
      '파벌 시스템',
      '거래 시스템',
      '돌연변이 몬스터',
      '지하 벙커',
      '스토리 퀘스트',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 180,
    playerCount: { min: 1, max: 20 },
  },
  {
    id: 'survival-underwater',
    name: '심해 서바이벌',
    description:
      '바다 깊은 곳에 갇혔습니다. 산소를 관리하고 수중 기지를 건설하며, 심해 생물들의 위협에서 살아남으세요.',
    category: 'survival',
    tags: ['서바이벌', '심해', '수중', '산소'],
    difficulty: 'hard',
    features: [
      '산소 시스템',
      '수중 기지 건설',
      '심해 탐험',
      '바다 몬스터',
      '잠수정 제작',
      '해저 동굴',
      '난파선 탐험',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 140,
    playerCount: { min: 1, max: 8 },
  },
  {
    id: 'survival-space',
    name: '우주 정거장 생존',
    description:
      '손상된 우주 정거장에서 살아남으세요. 산소, 전력, 식량을 관리하고 고장난 시스템을 수리하여 지구로 귀환해야 합니다.',
    category: 'survival',
    tags: ['서바이벌', '우주', 'SF', '시스템관리'],
    difficulty: 'hard',
    features: [
      '산소/전력 관리',
      '시스템 수리',
      '우주 유영',
      '외계 생물체',
      '탈출 미션',
      '과학 실험',
      '구조 신호 보내기',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 160,
    playerCount: { min: 1, max: 6 },
  },
];

export default survivalConcepts;
