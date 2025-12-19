import { Concept, ConceptCategory } from '@/types';
import { educationConcepts, educationCategories } from './education';
import {
  gameConcepts,
  gameCategories,
  rpgConcepts,
  survivalConcepts,
  towerDefenseConcepts,
  minigameConcepts,
  koreanTraditionalConcepts,
  futureCityConcepts,
} from './games';

// 모든 컨셉 통합
export const allConcepts: Concept[] = [...educationConcepts, ...gameConcepts];

// 모든 카테고리 정의
export const allCategories: Array<{
  id: ConceptCategory;
  name: string;
  description: string;
  icon: string;
  conceptCount: number;
}> = [
  {
    id: 'education',
    name: '교육',
    description: '과학 실험 및 교육 콘텐츠',
    icon: '📚',
    conceptCount: educationConcepts.length,
  },
  {
    id: 'rpg',
    name: 'RPG',
    description: '역할 수행 게임',
    icon: '⚔️',
    conceptCount: rpgConcepts.length,
  },
  {
    id: 'survival',
    name: '서바이벌',
    description: '생존 게임',
    icon: '🏕️',
    conceptCount: survivalConcepts.length,
  },
  {
    id: 'tower-defense',
    name: '타워 디펜스',
    description: '방어 게임',
    icon: '🏰',
    conceptCount: towerDefenseConcepts.length,
  },
  {
    id: 'minigame',
    name: '미니게임',
    description: '간단한 경쟁 게임',
    icon: '🎮',
    conceptCount: minigameConcepts.length,
  },
  {
    id: 'korean-traditional',
    name: '한국 전통',
    description: '한국 문화 체험',
    icon: '🇰🇷',
    conceptCount: koreanTraditionalConcepts.length,
  },
  {
    id: 'future-city',
    name: '미래 도시',
    description: 'SF 도시 건설',
    icon: '🌆',
    conceptCount: futureCityConcepts.length,
  },
  {
    id: 'custom',
    name: '커스텀',
    description: '직접 만들기',
    icon: '✨',
    conceptCount: 0,
  },
];

// 카테고리별 컨셉 가져오기
export function getConceptsByCategory(category: ConceptCategory): Concept[] {
  switch (category) {
    case 'education':
      return educationConcepts;
    case 'rpg':
      return rpgConcepts;
    case 'survival':
      return survivalConcepts;
    case 'tower-defense':
      return towerDefenseConcepts;
    case 'minigame':
      return minigameConcepts;
    case 'korean-traditional':
      return koreanTraditionalConcepts;
    case 'future-city':
      return futureCityConcepts;
    case 'custom':
      return [];
    default:
      return [];
  }
}

// 난이도별 컨셉 가져오기
export function getConceptsByDifficulty(
  difficulty: 'easy' | 'normal' | 'hard'
): Concept[] {
  return allConcepts.filter((concept) => concept.difficulty === difficulty);
}

// 태그로 컨셉 검색
export function getConceptsByTag(tag: string): Concept[] {
  const lowerTag = tag.toLowerCase();
  return allConcepts.filter((concept) =>
    concept.tags.some((t) => t.toLowerCase().includes(lowerTag))
  );
}

// 텍스트 검색
export function searchConcepts(query: string): Concept[] {
  const lowerQuery = query.toLowerCase();
  return allConcepts.filter(
    (concept) =>
      concept.name.toLowerCase().includes(lowerQuery) ||
      concept.description.toLowerCase().includes(lowerQuery) ||
      concept.tags.some((tag) => tag.toLowerCase().includes(lowerQuery))
  );
}

// ID로 컨셉 찾기
export function getConceptById(id: string): Concept | undefined {
  return allConcepts.find((concept) => concept.id === id);
}

// 인기 컨셉 (난이도 기준 정렬)
export function getPopularConcepts(limit: number = 10): Concept[] {
  return allConcepts.slice(0, limit);
}

// 추천 컨셉 (랜덤)
export function getRecommendedConcepts(limit: number = 6): Concept[] {
  const shuffled = [...allConcepts].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, limit);
}

// 학년별 교육 컨셉 가져오기
export function getEducationConceptsByGrade(grade: number): Concept[] {
  return educationConcepts.filter(
    (concept) => concept.curriculum?.grade === grade
  );
}

// 플레이어 수에 맞는 컨셉
export function getConceptsByPlayerCount(
  playerCount: number
): Concept[] {
  return allConcepts.filter(
    (concept) =>
      concept.playerCount.min <= playerCount &&
      concept.playerCount.max >= playerCount
  );
}

// 예상 빌드 시간별 컨셉
export function getConceptsByBuildTime(
  maxMinutes: number
): Concept[] {
  return allConcepts.filter(
    (concept) => concept.estimatedBuildTime <= maxMinutes
  );
}

// 내보내기
export {
  educationConcepts,
  educationCategories,
  gameConcepts,
  gameCategories,
  rpgConcepts,
  survivalConcepts,
  towerDefenseConcepts,
  minigameConcepts,
  koreanTraditionalConcepts,
  futureCityConcepts,
};
