import { Concept } from '@/types';
import physicsExperiments from './physics';
import chemistryExperiments from './chemistry';
import biologyExperiments from './biology';
import earthScienceExperiments from './earthScience';

export const educationConcepts: Concept[] = [
  ...physicsExperiments,
  ...chemistryExperiments,
  ...biologyExperiments,
  ...earthScienceExperiments,
];

export const educationCategories = [
  {
    id: 'physics',
    name: '물리',
    description: '힘, 운동, 에너지, 전기에 관한 실험',
    icon: '⚡',
    concepts: physicsExperiments,
  },
  {
    id: 'chemistry',
    name: '화학',
    description: '물질의 성질, 변화, 반응에 관한 실험',
    icon: '🧪',
    concepts: chemistryExperiments,
  },
  {
    id: 'biology',
    name: '생물',
    description: '생명체의 구조, 기능, 생태계에 관한 실험',
    icon: '🌱',
    concepts: biologyExperiments,
  },
  {
    id: 'earth-science',
    name: '지구과학',
    description: '지구, 날씨, 우주에 관한 실험',
    icon: '🌍',
    concepts: earthScienceExperiments,
  },
];

export function getEducationConceptsByGrade(grade: number): Concept[] {
  return educationConcepts.filter(
    (concept) => concept.curriculum?.grade === grade
  );
}

export function getEducationConceptsBySubject(
  subject: 'physics' | 'chemistry' | 'biology' | 'earth-science'
): Concept[] {
  switch (subject) {
    case 'physics':
      return physicsExperiments;
    case 'chemistry':
      return chemistryExperiments;
    case 'biology':
      return biologyExperiments;
    case 'earth-science':
      return earthScienceExperiments;
    default:
      return [];
  }
}

export function getEducationConceptsByDifficulty(
  difficulty: 'easy' | 'normal' | 'hard'
): Concept[] {
  return educationConcepts.filter((concept) => concept.difficulty === difficulty);
}

export { physicsExperiments, chemistryExperiments, biologyExperiments, earthScienceExperiments };
