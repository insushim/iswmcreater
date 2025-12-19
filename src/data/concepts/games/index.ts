import { Concept } from '@/types';
import rpgConcepts, { rpgClasses, rpgSkills, rpgQuests, rpgItems } from './rpg';
import survivalConcepts, { survivalEvents, survivalRecipes } from './survival';
import towerDefenseConcepts, { towers, enemies } from './towerDefense';
import minigameConcepts, {
  koreanTraditionalConcepts,
  futureCityConcepts,
} from './minigames';

// 모든 게임 컨셉 통합
export const gameConcepts: Concept[] = [
  ...rpgConcepts,
  ...survivalConcepts,
  ...towerDefenseConcepts,
  ...minigameConcepts,
  ...koreanTraditionalConcepts,
  ...futureCityConcepts,
];

// 카테고리별 컨셉
export const gameCategories = [
  {
    id: 'rpg',
    name: 'RPG',
    description: '역할 수행 게임, 퀘스트, 레벨업 시스템',
    icon: '⚔️',
    concepts: rpgConcepts,
  },
  {
    id: 'survival',
    name: '서바이벌',
    description: '생존, 자원 관리, 기지 건설',
    icon: '🏕️',
    concepts: survivalConcepts,
  },
  {
    id: 'tower-defense',
    name: '타워 디펜스',
    description: '방어 타워 건설, 웨이브 방어',
    icon: '🏰',
    concepts: towerDefenseConcepts,
  },
  {
    id: 'minigame',
    name: '미니게임',
    description: '간단하고 재미있는 경쟁 게임',
    icon: '🎮',
    concepts: minigameConcepts,
  },
  {
    id: 'korean-traditional',
    name: '한국 전통',
    description: '한국의 역사와 문화 체험',
    icon: '🇰🇷',
    concepts: koreanTraditionalConcepts,
  },
  {
    id: 'future-city',
    name: '미래 도시',
    description: 'SF, 사이버펑크, 우주 탐험',
    icon: '🌆',
    concepts: futureCityConcepts,
  },
];

// 헬퍼 함수들
export function getConceptsByCategory(category: string): Concept[] {
  const categoryData = gameCategories.find((c) => c.id === category);
  return categoryData?.concepts || [];
}

export function getConceptsByDifficulty(
  difficulty: 'easy' | 'normal' | 'hard'
): Concept[] {
  return gameConcepts.filter((concept) => concept.difficulty === difficulty);
}

export function getConceptsByTag(tag: string): Concept[] {
  return gameConcepts.filter((concept) =>
    concept.tags.some((t) => t.toLowerCase().includes(tag.toLowerCase()))
  );
}

export function searchConcepts(query: string): Concept[] {
  const lowerQuery = query.toLowerCase();
  return gameConcepts.filter(
    (concept) =>
      concept.name.toLowerCase().includes(lowerQuery) ||
      concept.description.toLowerCase().includes(lowerQuery) ||
      concept.tags.some((tag) => tag.toLowerCase().includes(lowerQuery))
  );
}

// RPG 시스템 데이터 내보내기
export { rpgClasses, rpgSkills, rpgQuests, rpgItems };

// 서바이벌 시스템 데이터 내보내기
export { survivalEvents, survivalRecipes };

// 타워 디펜스 시스템 데이터 내보내기
export { towers, enemies };

// 개별 카테고리 내보내기
export {
  rpgConcepts,
  survivalConcepts,
  towerDefenseConcepts,
  minigameConcepts,
  koreanTraditionalConcepts,
  futureCityConcepts,
};
