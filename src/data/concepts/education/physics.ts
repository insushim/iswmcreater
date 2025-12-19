import { Concept } from '@/types';

export const physicsExperiments: Concept[] = [
  // 3-4학년 물리 실험
  {
    id: 'physics-magnet-3',
    name: '자석의 성질 탐구',
    description:
      '자석의 N극과 S극, 인력과 척력을 마인크래프트에서 시각적으로 체험합니다. 자석 블록을 사용하여 물체를 끌어당기거나 밀어내는 실험을 진행합니다.',
    category: 'education',
    tags: ['물리', '자석', '3학년', '인력', '척력'],
    difficulty: 'easy',
    features: [
      '자석 N극/S극 표시 블록',
      '금속 아이템 인력 시뮬레이션',
      '자석 거리에 따른 힘 변화',
      '나침반 제작 및 방향 확인',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 15,
    playerCount: { min: 1, max: 30 },
    curriculum: {
      subject: '과학',
      grade: 3,
      unit: '자석의 이용',
      achievement: '[4과01-01] 자석의 성질을 탐구하고 생활에서 자석의 이용 사례를 조사할 수 있다.',
    },
  },
  {
    id: 'physics-shadow-3',
    name: '그림자 놀이터',
    description:
      '빛과 그림자의 관계를 탐구하는 맵입니다. 광원의 위치와 물체의 관계에 따라 그림자가 어떻게 변하는지 관찰합니다.',
    category: 'education',
    tags: ['물리', '빛', '그림자', '3학년'],
    difficulty: 'easy',
    features: [
      '다양한 광원 배치 (횃불, 글로우스톤)',
      '그림자 관찰 구역',
      '광원 거리별 그림자 크기 변화',
      '불투명/투명 물체 비교',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 20,
    playerCount: { min: 1, max: 30 },
    curriculum: {
      subject: '과학',
      grade: 3,
      unit: '그림자와 거울',
      achievement: '[4과02-01] 빛과 그림자의 관계를 탐구하고 그림자의 특징을 설명할 수 있다.',
    },
  },
  {
    id: 'physics-mirror-4',
    name: '거울의 세계',
    description:
      '거울의 반사 원리를 탐구합니다. 평면거울, 오목거울, 볼록거울에서 물체가 어떻게 보이는지 마인크래프트 구조물로 표현합니다.',
    category: 'education',
    tags: ['물리', '빛', '거울', '반사', '4학년'],
    difficulty: 'normal',
    features: [
      '평면거울 반사 시뮬레이션',
      '대칭 구조물 퍼즐',
      '거울 미로',
      '상의 위치 표시',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 25,
    playerCount: { min: 1, max: 30 },
    curriculum: {
      subject: '과학',
      grade: 4,
      unit: '그림자와 거울',
      achievement: '[4과02-02] 거울에 비친 물체의 모습을 관찰하여 거울의 특징을 설명할 수 있다.',
    },
  },
  {
    id: 'physics-weight-4',
    name: '무게 측정 실험실',
    description:
      '용수철저울과 양팔저울의 원리를 이해하고, 다양한 물체의 무게를 측정하는 실험을 진행합니다.',
    category: 'education',
    tags: ['물리', '무게', '저울', '4학년', '측정'],
    difficulty: 'normal',
    features: [
      '양팔저울 시뮬레이션',
      '용수철저울 구현',
      '무게 단위 학습',
      '무게 비교 퀴즈',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 20,
    playerCount: { min: 1, max: 30 },
    curriculum: {
      subject: '과학',
      grade: 4,
      unit: '물체의 무게',
      achievement: '[4과07-01] 양팔저울이나 용수철저울을 사용하여 물체의 무게를 측정할 수 있다.',
    },
  },

  // 5-6학년 물리 실험
  {
    id: 'physics-pendulum-5',
    name: '진자의 비밀',
    description:
      '진자 운동의 주기와 진폭의 관계를 탐구합니다. 줄의 길이에 따른 진자 주기 변화를 마인크래프트에서 시각적으로 관찰합니다.',
    category: 'education',
    tags: ['물리', '진자', '주기', '5학년', '운동'],
    difficulty: 'normal',
    features: [
      '다양한 길이의 진자 구현',
      '진자 주기 측정',
      '시계 메커니즘 시연',
      '갈릴레이의 발견 스토리',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 30,
    playerCount: { min: 1, max: 30 },
    curriculum: {
      subject: '과학',
      grade: 5,
      unit: '물체의 운동',
      achievement: '[6과07-01] 물체의 위치와 움직임을 관찰하여 속력과 운동 방향을 설명할 수 있다.',
    },
  },
  {
    id: 'physics-lever-5',
    name: '지레의 원리',
    description:
      '지레의 원리를 이해하고 받침점, 힘점, 작용점의 위치에 따른 효율 변화를 실험합니다.',
    category: 'education',
    tags: ['물리', '지레', '도구', '5학년', '힘'],
    difficulty: 'normal',
    features: [
      '1종/2종/3종 지레 구현',
      '무거운 블록 들어올리기 실험',
      '일상생활 지레 도구 소개',
      '지레 퍼즐 챌린지',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 25,
    playerCount: { min: 1, max: 30 },
    curriculum: {
      subject: '과학',
      grade: 5,
      unit: '물체의 운동',
      achievement: '[6과07-02] 도르래나 지레와 같은 간단한 도구를 사용하여 물체를 움직이는 원리를 설명할 수 있다.',
    },
  },
  {
    id: 'physics-electricity-6',
    name: '전기 회로 실험실',
    description:
      '전기 회로의 구성 요소를 이해하고, 직렬/병렬 회로를 만들어 전구의 밝기 변화를 관찰합니다.',
    category: 'education',
    tags: ['물리', '전기', '회로', '6학년', '전류'],
    difficulty: 'hard',
    features: [
      '레드스톤 회로 기초',
      '직렬/병렬 회로 구현',
      '전구 밝기 비교',
      '스위치와 퓨즈 시뮬레이션',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 40,
    playerCount: { min: 1, max: 30 },
    curriculum: {
      subject: '과학',
      grade: 6,
      unit: '전기의 이용',
      achievement: '[6과08-01] 전기 회로의 구성 요소를 알고 전기 회로를 꾸밀 수 있다.',
    },
  },
  {
    id: 'physics-electromagnet-6',
    name: '전자석 연구소',
    description:
      '전자석의 원리를 이해하고, 코일 감은 수와 전류의 세기에 따른 전자석의 세기 변화를 탐구합니다.',
    category: 'education',
    tags: ['물리', '전자석', '전기', '자기', '6학년'],
    difficulty: 'hard',
    features: [
      '전자석 구현 (레드스톤 활용)',
      '금속 아이템 분류기',
      '전자석 크레인',
      '전자석 강도 조절 시스템',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 45,
    playerCount: { min: 1, max: 30 },
    curriculum: {
      subject: '과학',
      grade: 6,
      unit: '전기의 이용',
      achievement: '[6과08-03] 전자석의 성질을 탐구하고 전자석을 만들어 활용할 수 있다.',
    },
  },
  {
    id: 'physics-sound-5',
    name: '소리의 성질 탐험',
    description:
      '소리의 발생, 전달, 반사에 대해 탐구합니다. 다양한 악기의 소리와 진동의 관계를 마인크래프트에서 체험합니다.',
    category: 'education',
    tags: ['물리', '소리', '진동', '파동', '5학년'],
    difficulty: 'normal',
    features: [
      '노트블록 악기 연주',
      '소리 높낮이 실험',
      '메아리 동굴',
      '방음 구조물 만들기',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 30,
    playerCount: { min: 1, max: 30 },
    curriculum: {
      subject: '과학',
      grade: 5,
      unit: '소리의 성질',
      achievement: '[6과05-01] 물체에서 소리가 날 때의 공통점을 찾아 소리가 나는 이유를 설명할 수 있다.',
    },
  },
  {
    id: 'physics-energy-6',
    name: '에너지 변환 놀이공원',
    description:
      '다양한 에너지의 형태와 에너지 전환에 대해 학습합니다. 롤러코스터를 통해 위치에너지와 운동에너지의 변환을 체험합니다.',
    category: 'education',
    tags: ['물리', '에너지', '전환', '6학년'],
    difficulty: 'hard',
    features: [
      '롤러코스터 타기',
      '에너지 변환 시각화',
      '위치/운동에너지 비교',
      '에너지 보존 법칙 체험',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 50,
    playerCount: { min: 1, max: 30 },
    curriculum: {
      subject: '과학',
      grade: 6,
      unit: '에너지와 생활',
      achievement: '[6과09-01] 일상생활에서 에너지의 형태가 전환되는 다양한 예를 찾을 수 있다.',
    },
  },
];

export default physicsExperiments;
