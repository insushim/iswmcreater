import { Concept } from '@/types';

// 타워 타입 정의
export interface Tower {
  id: string;
  name: string;
  description: string;
  type: 'attack' | 'slow' | 'support' | 'special';
  cost: number;
  damage: number;
  range: number;
  attackSpeed: number;
  upgrades: TowerUpgrade[];
}

export interface TowerUpgrade {
  level: number;
  name: string;
  cost: number;
  damageBonus: number;
  rangeBonus: number;
  specialEffect?: string;
}

// 적 타입 정의
export interface Enemy {
  id: string;
  name: string;
  description: string;
  health: number;
  speed: number;
  armor: number;
  reward: number;
  abilities?: string[];
  isBoss?: boolean;
}

// 타워 정의
export const towers: Tower[] = [
  {
    id: 'arrow_tower',
    name: '화살 타워',
    description: '기본적인 원거리 공격 타워. 빠른 공격 속도가 특징입니다.',
    type: 'attack',
    cost: 100,
    damage: 10,
    range: 8,
    attackSpeed: 1.5,
    upgrades: [
      { level: 2, name: '강화 화살', cost: 75, damageBonus: 5, rangeBonus: 0 },
      { level: 3, name: '연발 화살', cost: 150, damageBonus: 8, rangeBonus: 1, specialEffect: 'multi_shot:2' },
      { level: 4, name: '독화살', cost: 300, damageBonus: 12, rangeBonus: 2, specialEffect: 'poison:3s' },
    ],
  },
  {
    id: 'cannon_tower',
    name: '대포 타워',
    description: '범위 피해를 주는 강력한 타워. 느리지만 강력합니다.',
    type: 'attack',
    cost: 200,
    damage: 30,
    range: 6,
    attackSpeed: 0.5,
    upgrades: [
      { level: 2, name: '폭발탄', cost: 150, damageBonus: 15, rangeBonus: 0, specialEffect: 'explosion:2' },
      { level: 3, name: '소이탄', cost: 300, damageBonus: 20, rangeBonus: 1, specialEffect: 'fire:5s' },
      { level: 4, name: '핵탄두', cost: 600, damageBonus: 50, rangeBonus: 2, specialEffect: 'explosion:4' },
    ],
  },
  {
    id: 'ice_tower',
    name: '얼음 타워',
    description: '적을 둔화시키는 타워. 다른 타워와 조합하면 효과적입니다.',
    type: 'slow',
    cost: 150,
    damage: 5,
    range: 6,
    attackSpeed: 1.0,
    upgrades: [
      { level: 2, name: '빙결', cost: 100, damageBonus: 3, rangeBonus: 1, specialEffect: 'slow:30%' },
      { level: 3, name: '동결', cost: 200, damageBonus: 5, rangeBonus: 2, specialEffect: 'slow:50%' },
      { level: 4, name: '절대영도', cost: 400, damageBonus: 10, rangeBonus: 3, specialEffect: 'freeze:2s' },
    ],
  },
  {
    id: 'magic_tower',
    name: '마법 타워',
    description: '방어력을 무시하는 마법 공격. 보스에게 효과적입니다.',
    type: 'attack',
    cost: 250,
    damage: 25,
    range: 7,
    attackSpeed: 0.8,
    upgrades: [
      { level: 2, name: '마력 강화', cost: 175, damageBonus: 15, rangeBonus: 0, specialEffect: 'ignore_armor' },
      { level: 3, name: '연쇄 번개', cost: 350, damageBonus: 20, rangeBonus: 1, specialEffect: 'chain:3' },
      { level: 4, name: '마법 폭발', cost: 700, damageBonus: 40, rangeBonus: 2, specialEffect: 'magic_explosion:3' },
    ],
  },
  {
    id: 'support_tower',
    name: '지원 타워',
    description: '주변 타워의 능력을 강화합니다.',
    type: 'support',
    cost: 300,
    damage: 0,
    range: 5,
    attackSpeed: 0,
    upgrades: [
      { level: 2, name: '공격력 강화', cost: 200, damageBonus: 0, rangeBonus: 1, specialEffect: 'buff_damage:20%' },
      { level: 3, name: '공속 강화', cost: 400, damageBonus: 0, rangeBonus: 1, specialEffect: 'buff_speed:30%' },
      { level: 4, name: '궁극 강화', cost: 800, damageBonus: 0, rangeBonus: 2, specialEffect: 'buff_all:50%' },
    ],
  },
  {
    id: 'tesla_tower',
    name: '테슬라 타워',
    description: '체인 번개로 여러 적을 동시에 공격합니다.',
    type: 'special',
    cost: 350,
    damage: 20,
    range: 7,
    attackSpeed: 0.7,
    upgrades: [
      { level: 2, name: '전도 강화', cost: 250, damageBonus: 10, rangeBonus: 0, specialEffect: 'chain:4' },
      { level: 3, name: '과전압', cost: 500, damageBonus: 20, rangeBonus: 1, specialEffect: 'stun:0.5s' },
      { level: 4, name: '번개 폭풍', cost: 1000, damageBonus: 40, rangeBonus: 2, specialEffect: 'chain:8' },
    ],
  },
];

// 적 정의
export const enemies: Enemy[] = [
  {
    id: 'zombie_walker',
    name: '좀비',
    description: '가장 기본적인 적. 느리지만 꾸준히 몰려옵니다.',
    health: 50,
    speed: 0.8,
    armor: 0,
    reward: 10,
  },
  {
    id: 'skeleton_runner',
    name: '스켈레톤',
    description: '빠른 이동 속도를 가진 적.',
    health: 30,
    speed: 1.5,
    armor: 0,
    reward: 15,
  },
  {
    id: 'armored_zombie',
    name: '갑옷 좀비',
    description: '높은 방어력을 가진 적. 마법 타워가 효과적입니다.',
    health: 100,
    speed: 0.6,
    armor: 10,
    reward: 25,
  },
  {
    id: 'witch',
    name: '마녀',
    description: '주변 적을 치유하는 위험한 적.',
    health: 60,
    speed: 1.0,
    armor: 0,
    reward: 30,
    abilities: ['heal_nearby'],
  },
  {
    id: 'enderman',
    name: '엔더맨',
    description: '순간이동 능력으로 타워를 회피합니다.',
    health: 80,
    speed: 1.2,
    armor: 0,
    reward: 40,
    abilities: ['teleport'],
  },
  {
    id: 'creeper_bomber',
    name: '크리퍼',
    description: '목표에 도달하면 폭발하여 큰 피해를 줍니다.',
    health: 40,
    speed: 1.3,
    armor: 0,
    reward: 20,
    abilities: ['explode_on_goal'],
  },
  {
    id: 'wither_skeleton',
    name: '위더 스켈레톤',
    description: '위더 효과를 가진 강력한 적.',
    health: 150,
    speed: 0.9,
    armor: 5,
    reward: 50,
    abilities: ['wither_aura'],
  },
  {
    id: 'boss_warden',
    name: '워든 (보스)',
    description: '엄청난 체력과 방어력을 가진 보스.',
    health: 2000,
    speed: 0.5,
    armor: 20,
    reward: 500,
    abilities: ['roar_stun', 'damage_reduction'],
    isBoss: true,
  },
  {
    id: 'boss_dragon',
    name: '엔더 드래곤 (보스)',
    description: '하늘을 날며 공격하는 최종 보스.',
    health: 5000,
    speed: 1.5,
    armor: 15,
    reward: 1000,
    abilities: ['flying', 'fireball', 'summon_minions'],
    isBoss: true,
  },
];

// 타워 디펜스 게임 컨셉
export const towerDefenseConcepts: Concept[] = [
  {
    id: 'td-classic',
    name: '클래식 타워 디펜스',
    description:
      '정해진 경로를 따라 오는 적들을 타워로 막아야 합니다. 6종류의 타워와 업그레이드 시스템으로 전략을 세우세요.',
    category: 'tower-defense',
    tags: ['타워디펜스', '전략', '웨이브', '타워'],
    difficulty: 'normal',
    features: [
      '6종류 타워',
      '타워 업그레이드',
      '30 웨이브',
      '보스 웨이브',
      '난이도 선택',
      '점수 시스템',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 100,
    playerCount: { min: 1, max: 4 },
  },
  {
    id: 'td-maze',
    name: '미로 타워 디펜스',
    description:
      '타워를 배치하여 적의 경로를 만들어야 합니다. 최대한 긴 경로를 만들어 적을 처치하세요.',
    category: 'tower-defense',
    tags: ['타워디펜스', '미로', '전략', '경로설계'],
    difficulty: 'hard',
    features: [
      '자유 타워 배치',
      '경로 생성 시스템',
      '길 막기 전략',
      '무한 웨이브 모드',
      '최적 경로 보너스',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 120,
    playerCount: { min: 1, max: 4 },
  },
  {
    id: 'td-coop',
    name: '협동 타워 디펜스',
    description:
      '친구들과 함께 거점을 방어하세요. 각자 영역을 담당하며 협력하여 적의 침공을 막아야 합니다.',
    category: 'tower-defense',
    tags: ['타워디펜스', '협동', '멀티플레이', '거점방어'],
    difficulty: 'normal',
    features: [
      '4명 협동 플레이',
      '영역 분담',
      '자원 공유',
      '특수 협동 타워',
      '보스 레이드',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 130,
    playerCount: { min: 2, max: 8 },
  },
  {
    id: 'td-pvp',
    name: 'PvP 타워 디펜스',
    description:
      '상대방에게 적을 보내면서 자신의 기지를 방어하세요. 먼저 상대 기지를 파괴하면 승리합니다.',
    category: 'tower-defense',
    tags: ['타워디펜스', 'PvP', '대전', '경쟁'],
    difficulty: 'hard',
    features: [
      '1v1 / 2v2 모드',
      '적 보내기 시스템',
      '인컴 시스템',
      '타워 합성',
      '랭킹 시스템',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 150,
    playerCount: { min: 2, max: 4 },
  },
  {
    id: 'td-kingdom',
    name: '왕국 방어전',
    description:
      '중세 판타지 배경의 타워 디펜스. 기사, 마법사, 궁수 타워로 왕국을 지키세요. 스토리 캠페인이 포함되어 있습니다.',
    category: 'tower-defense',
    tags: ['타워디펜스', '판타지', '중세', '스토리'],
    difficulty: 'normal',
    features: [
      '스토리 캠페인',
      '영웅 시스템',
      '마법 주문',
      '15개 맵',
      '특수 능력',
      '업적 시스템',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 180,
    playerCount: { min: 1, max: 4 },
  },
  {
    id: 'td-endless',
    name: '무한 웨이브 디펜스',
    description:
      '끝없이 몰려오는 적들과 싸우세요. 얼마나 오래 버틸 수 있을까요? 최고 기록에 도전하세요.',
    category: 'tower-defense',
    tags: ['타워디펜스', '무한', '생존', '기록도전'],
    difficulty: 'hard',
    features: [
      '무한 웨이브',
      '난이도 증가',
      '랜덤 보너스',
      '글로벌 리더보드',
      '업적',
      '일일 도전',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 90,
    playerCount: { min: 1, max: 4 },
  },
];

export default towerDefenseConcepts;
