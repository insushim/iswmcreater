import { Concept } from '@/types';

export const biologyExperiments: Concept[] = [
  // 3-4학년 생물 실험
  {
    id: 'biology-plant-life-3',
    name: '식물의 한살이',
    description:
      '씨앗이 싹트고, 자라서 꽃이 피고, 열매를 맺는 과정을 마인크래프트에서 관찰합니다.',
    category: 'education',
    tags: ['생물', '식물', '생장', '3학년'],
    difficulty: 'easy',
    features: [
      '씨앗 발아 시뮬레이션',
      '식물 성장 타임랩스',
      '꽃과 열매 관찰',
      '계절별 식물 변화',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 25,
    playerCount: { min: 1, max: 30 },
    curriculum: {
      subject: '과학',
      grade: 3,
      unit: '동물의 한살이',
      achievement: '[4과09-01] 여러 가지 동물의 한살이 과정을 알아보고 공통점과 차이점을 설명할 수 있다.',
    },
  },
  {
    id: 'biology-animal-life-3',
    name: '동물의 한살이',
    description:
      '여러 가지 동물이 태어나서 자라는 과정을 관찰하고, 동물의 한살이를 비교합니다.',
    category: 'education',
    tags: ['생물', '동물', '한살이', '3학년'],
    difficulty: 'easy',
    features: [
      '알을 낳는 동물 vs 새끼를 낳는 동물',
      '배추흰나비 변태 과정',
      '개구리 변태 관찰',
      '동물 성장 단계 퀴즈',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 30,
    playerCount: { min: 1, max: 30 },
    curriculum: {
      subject: '과학',
      grade: 3,
      unit: '동물의 한살이',
      achievement: '[4과09-02] 알에서 태어나는 동물과 새끼로 태어나는 동물의 한살이를 비교할 수 있다.',
    },
  },
  {
    id: 'biology-ecosystem-4',
    name: '생태계 탐험',
    description:
      '숲, 연못, 사막 등 다양한 생태계를 탐험하며 생물과 환경의 관계를 이해합니다.',
    category: 'education',
    tags: ['생물', '생태계', '환경', '4학년'],
    difficulty: 'normal',
    features: [
      '다양한 생태계 바이옴',
      '먹이사슬 시각화',
      '환경에 적응한 생물 관찰',
      '생태계 균형 게임',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 40,
    playerCount: { min: 1, max: 30 },
    curriculum: {
      subject: '과학',
      grade: 4,
      unit: '생태계와 환경',
      achievement: '[4과10-01] 생태계의 구성 요소와 상호 관계를 탐구하고 이를 설명할 수 있다.',
    },
  },
  {
    id: 'biology-adaptation-4',
    name: '생물의 적응',
    description:
      '다양한 환경에 적응한 생물들의 특징을 탐구합니다. 사막, 극지방, 바다 등 특수 환경의 생물을 관찰합니다.',
    category: 'education',
    tags: ['생물', '적응', '환경', '4학년'],
    difficulty: 'normal',
    features: [
      '사막 생물 관찰구역',
      '극지방 생물 관찰구역',
      '바다 생물 수족관',
      '적응 특성 매칭 게임',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 35,
    playerCount: { min: 1, max: 30 },
    curriculum: {
      subject: '과학',
      grade: 4,
      unit: '동물의 생활',
      achievement: '[4과08-01] 여러 가지 동물이 사는 환경과 생김새를 관련지어 설명할 수 있다.',
    },
  },

  // 5-6학년 생물 실험
  {
    id: 'biology-human-body-5',
    name: '인체 탐험',
    description:
      '인체의 소화, 순환, 호흡 기관을 거대화하여 내부를 탐험합니다.',
    category: 'education',
    tags: ['생물', '인체', '기관', '5학년'],
    difficulty: 'hard',
    features: [
      '거대 소화기관 탐험',
      '심장과 혈관 여행',
      '폐와 호흡 시뮬레이션',
      '영양소 이동 경로 체험',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 60,
    playerCount: { min: 1, max: 30 },
    curriculum: {
      subject: '과학',
      grade: 5,
      unit: '우리 몸의 구조와 기능',
      achievement: '[6과12-01] 소화, 순환, 호흡, 배설 기관의 구조와 기능을 설명할 수 있다.',
    },
  },
  {
    id: 'biology-photosynthesis-5',
    name: '광합성 연구소',
    description:
      '식물의 광합성 과정을 탐구하고, 광합성에 필요한 조건과 생성물을 확인합니다.',
    category: 'education',
    tags: ['생물', '식물', '광합성', '5학년'],
    difficulty: 'normal',
    features: [
      '광합성 과정 시각화',
      '빛/물/이산화탄소 조건 실험',
      '녹말 검출 실험',
      '산소 발생 관찰',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 35,
    playerCount: { min: 1, max: 30 },
    curriculum: {
      subject: '과학',
      grade: 5,
      unit: '식물의 구조와 기능',
      achievement: '[6과11-01] 식물의 잎에서 일어나는 광합성을 탐구하고 이해할 수 있다.',
    },
  },
  {
    id: 'biology-cell-6',
    name: '세포의 세계',
    description:
      '세포의 구조를 탐구하고, 동물 세포와 식물 세포의 공통점과 차이점을 비교합니다.',
    category: 'education',
    tags: ['생물', '세포', '구조', '6학년'],
    difficulty: 'hard',
    features: [
      '거대 세포 내부 탐험',
      '동물 세포 vs 식물 세포',
      '세포 소기관 기능 학습',
      '세포 분열 시뮬레이션',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 45,
    playerCount: { min: 1, max: 30 },
    curriculum: {
      subject: '과학',
      grade: 6,
      unit: '생물과 환경',
      achievement: '[6과14-01] 세포의 기본 구조를 관찰하고 설명할 수 있다.',
    },
  },
  {
    id: 'biology-foodchain-6',
    name: '먹이 그물 시뮬레이터',
    description:
      '생태계 내 생물들 간의 먹이 관계를 탐구하고, 먹이 사슬과 먹이 그물을 이해합니다.',
    category: 'education',
    tags: ['생물', '생태계', '먹이사슬', '6학년'],
    difficulty: 'hard',
    features: [
      '먹이사슬 역할놀이',
      '먹이그물 시각화',
      '생태계 균형 붕괴 시뮬레이션',
      '포식자-피식자 관계 게임',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 40,
    playerCount: { min: 1, max: 30 },
    curriculum: {
      subject: '과학',
      grade: 6,
      unit: '생물과 환경',
      achievement: '[6과14-02] 생물 요소와 비생물 요소의 관계, 먹이 사슬과 먹이 그물을 설명할 수 있다.',
    },
  },
  {
    id: 'biology-heredity-6',
    name: '유전의 비밀',
    description:
      '부모의 형질이 자손에게 전달되는 유전 현상을 탐구합니다.',
    category: 'education',
    tags: ['생물', '유전', '형질', '6학년'],
    difficulty: 'hard',
    features: [
      '완두콩 교배 실험',
      '형질 유전 시뮬레이션',
      '가계도 분석',
      '돌연변이 관찰',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 40,
    playerCount: { min: 1, max: 30 },
    curriculum: {
      subject: '과학',
      grade: 6,
      unit: '생물의 구조와 에너지',
      achievement: '[6과13-01] 유전 현상을 통해 자손이 부모의 형질을 닮는 이유를 설명할 수 있다.',
    },
  },
  {
    id: 'biology-environment-6',
    name: '환경 보전 프로젝트',
    description:
      '환경 오염의 원인과 영향을 알아보고, 환경 보전을 위한 방법을 탐구합니다.',
    category: 'education',
    tags: ['생물', '환경', '오염', '보전', '6학년'],
    difficulty: 'normal',
    features: [
      '오염된 환경 정화 미션',
      '재활용 분류 게임',
      '지속가능한 마을 건설',
      '멸종위기 동물 보호구역',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 45,
    playerCount: { min: 1, max: 30 },
    curriculum: {
      subject: '과학',
      grade: 6,
      unit: '생물과 환경',
      achievement: '[6과14-03] 생태계 평형을 이해하고 환경 보전의 중요성을 인식할 수 있다.',
    },
  },
];

export default biologyExperiments;
