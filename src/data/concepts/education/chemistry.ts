import { Concept } from '@/types';

export const chemistryExperiments: Concept[] = [
  // 3-4학년 화학 실험
  {
    id: 'chemistry-state-3',
    name: '물질의 세 가지 상태',
    description:
      '고체, 액체, 기체의 특성을 마인크래프트에서 시각적으로 탐구합니다. 얼음, 물, 수증기의 변화를 관찰합니다.',
    category: 'education',
    tags: ['화학', '상태변화', '3학년', '고체', '액체', '기체'],
    difficulty: 'easy',
    features: [
      '얼음 녹이기 실험',
      '물 끓이기 시뮬레이션',
      '입자 모형 시각화',
      '상태변화 퀴즈',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 20,
    playerCount: { min: 1, max: 30 },
    curriculum: {
      subject: '과학',
      grade: 3,
      unit: '물질의 상태',
      achievement: '[4과03-01] 물질의 상태를 고체, 액체, 기체로 구분하고 각 상태의 특징을 설명할 수 있다.',
    },
  },
  {
    id: 'chemistry-mixture-3',
    name: '혼합물 분리 대작전',
    description:
      '여러 가지 혼합물을 분리하는 방법을 탐구합니다. 체로 거르기, 자석 사용하기, 증발시키기 등의 방법을 실험합니다.',
    category: 'education',
    tags: ['화학', '혼합물', '분리', '3학년'],
    difficulty: 'easy',
    features: [
      '체로 거르기 시뮬레이션',
      '자석으로 금속 분리',
      '증발 실험',
      '혼합물 분류 게임',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 25,
    playerCount: { min: 1, max: 30 },
    curriculum: {
      subject: '과학',
      grade: 3,
      unit: '물질의 성질',
      achievement: '[4과04-02] 크기, 색깔 등 물질의 성질을 이용하여 혼합물을 분리할 수 있다.',
    },
  },
  {
    id: 'chemistry-dissolve-4',
    name: '용해의 마법',
    description:
      '물질이 물에 녹는 현상을 탐구합니다. 다양한 물질의 용해도와 용해 속도에 영향을 주는 요인을 실험합니다.',
    category: 'education',
    tags: ['화학', '용해', '용액', '4학년'],
    difficulty: 'normal',
    features: [
      '물질 용해 시뮬레이션',
      '온도에 따른 용해도',
      '포화 용액 만들기',
      '용해 속도 경주',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 25,
    playerCount: { min: 1, max: 30 },
    curriculum: {
      subject: '과학',
      grade: 4,
      unit: '용해와 용액',
      achievement: '[4과05-01] 용질이 용매에 녹는 현상을 관찰하고 용해의 예를 들 수 있다.',
    },
  },
  {
    id: 'chemistry-indicator-4',
    name: '산과 염기 탐정',
    description:
      '산성과 염기성 용액의 성질을 탐구하고, 지시약을 이용하여 용액을 분류하는 실험을 진행합니다.',
    category: 'education',
    tags: ['화학', '산', '염기', '지시약', '4학년'],
    difficulty: 'normal',
    features: [
      '리트머스 종이 테스트',
      'pH 수준 시각화',
      '일상 물질 분류',
      '중화 반응 실험',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 30,
    playerCount: { min: 1, max: 30 },
    curriculum: {
      subject: '과학',
      grade: 4,
      unit: '산과 염기',
      achievement: '[4과06-01] 용액의 산성이나 염기성을 알아보는 방법을 탐구하고, 지시약을 이용하여 분류할 수 있다.',
    },
  },

  // 5-6학년 화학 실험
  {
    id: 'chemistry-combustion-5',
    name: '연소의 조건 탐험',
    description:
      '물질이 타기 위한 세 가지 조건(탈 물질, 산소, 발화점 이상의 온도)을 탐구합니다.',
    category: 'education',
    tags: ['화학', '연소', '산소', '5학년'],
    difficulty: 'normal',
    features: [
      '연소 조건 실험',
      '소화 방법 탐구',
      '화재 예방 안전 교육',
      '이산화탄소 발생 관찰',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 30,
    playerCount: { min: 1, max: 30 },
    curriculum: {
      subject: '과학',
      grade: 5,
      unit: '연소와 소화',
      achievement: '[6과06-01] 연소가 일어나는 조건을 탐구하고, 연소 시 나타나는 현상을 설명할 수 있다.',
    },
  },
  {
    id: 'chemistry-fire-extinguish-5',
    name: '소화의 과학',
    description:
      '소화의 원리를 이해하고, 화재 상황에 맞는 적절한 소화 방법을 학습합니다.',
    category: 'education',
    tags: ['화학', '소화', '안전', '5학년'],
    difficulty: 'normal',
    features: [
      '다양한 소화 방법 실험',
      '소화기 사용법',
      '화재 대피 시뮬레이션',
      '소방관 역할 체험',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 35,
    playerCount: { min: 1, max: 30 },
    curriculum: {
      subject: '과학',
      grade: 5,
      unit: '연소와 소화',
      achievement: '[6과06-02] 소화의 조건을 알고 화재에 대처하는 방법을 익힐 수 있다.',
    },
  },
  {
    id: 'chemistry-solution-5',
    name: '용액의 진하기',
    description:
      '용액의 진하기를 비교하는 여러 가지 방법을 탐구하고, 농도의 개념을 이해합니다.',
    category: 'education',
    tags: ['화학', '용액', '농도', '5학년'],
    difficulty: 'normal',
    features: [
      '용액 농도 비교 실험',
      '밀도에 따른 층 분리',
      '설탕물 농도 측정',
      '농도 퀴즈 게임',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 25,
    playerCount: { min: 1, max: 30 },
    curriculum: {
      subject: '과학',
      grade: 5,
      unit: '용해와 용액',
      achievement: '[6과04-01] 용액의 진하기를 비교하는 방법을 탐구할 수 있다.',
    },
  },
  {
    id: 'chemistry-reaction-6',
    name: '화학 반응의 세계',
    description:
      '물질이 화학적으로 변화하는 여러 가지 예를 탐구하고, 화학 반응 전후의 물질 변화를 관찰합니다.',
    category: 'education',
    tags: ['화학', '반응', '변화', '6학년'],
    difficulty: 'hard',
    features: [
      '금속 산화 실험',
      '탄산음료 폭발 실험',
      '색깔 변화 반응',
      '새로운 물질 생성 관찰',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 35,
    playerCount: { min: 1, max: 30 },
    curriculum: {
      subject: '과학',
      grade: 6,
      unit: '화학 반응',
      achievement: '[6과10-01] 물질을 가열하거나 다른 물질과 섞을 때 물질이 변화하는 예를 관찰하고 설명할 수 있다.',
    },
  },
  {
    id: 'chemistry-crystal-6',
    name: '결정 성장 연구소',
    description:
      '포화 용액에서 결정이 만들어지는 과정을 관찰하고, 아름다운 결정을 성장시킵니다.',
    category: 'education',
    tags: ['화학', '결정', '용액', '6학년'],
    difficulty: 'normal',
    features: [
      '결정 성장 시뮬레이션',
      '다양한 결정 구조 관찰',
      '결정 정원 만들기',
      '자연 결정 탐험',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 30,
    playerCount: { min: 1, max: 30 },
    curriculum: {
      subject: '과학',
      grade: 6,
      unit: '용해와 용액',
      achievement: '[6과04-02] 용질의 종류에 따라 결정 모양이 다양함을 관찰하고 결정을 만들 수 있다.',
    },
  },
  {
    id: 'chemistry-gas-6',
    name: '기체의 성질 실험실',
    description:
      '여러 가지 기체의 성질을 탐구하고, 기체가 우리 생활에 어떻게 이용되는지 알아봅니다.',
    category: 'education',
    tags: ['화학', '기체', '산소', '이산화탄소', '6학년'],
    difficulty: 'hard',
    features: [
      '산소 발생 실험',
      '이산화탄소 특성 실험',
      '기체 수집 방법',
      '풍선 실험 시뮬레이션',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 40,
    playerCount: { min: 1, max: 30 },
    curriculum: {
      subject: '과학',
      grade: 6,
      unit: '기체의 성질',
      achievement: '[6과03-01] 산소와 이산화탄소의 성질을 비교하고, 이 기체가 생활에서 어떻게 사용되는지 설명할 수 있다.',
    },
  },
];

export default chemistryExperiments;
