import { Concept } from '@/types';

// 미니게임 컨셉
export const minigameConcepts: Concept[] = [
  {
    id: 'minigame-parkour',
    name: '파쿠르 마스터',
    description:
      '다양한 난이도의 파쿠르 코스를 클리어하세요. 체크포인트 시스템과 타임 어택 모드가 있습니다.',
    category: 'minigame',
    tags: ['미니게임', '파쿠르', '점프', '타임어택'],
    difficulty: 'normal',
    features: [
      '50개 이상의 코스',
      '체크포인트 시스템',
      '타임 어택 모드',
      '난이도별 분류',
      '랭킹 시스템',
      '숨겨진 코스',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 80,
    playerCount: { min: 1, max: 20 },
  },
  {
    id: 'minigame-spleef',
    name: '스플리프',
    description:
      '눈 블록 위에서 상대방을 떨어뜨리세요. 마지막까지 살아남는 플레이어가 승리합니다.',
    category: 'minigame',
    tags: ['미니게임', '스플리프', 'PvP', '생존'],
    difficulty: 'easy',
    features: [
      '여러 층 아레나',
      '파워업 아이템',
      '팀 모드',
      '자동 리셋',
      '관전 모드',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 40,
    playerCount: { min: 2, max: 16 },
  },
  {
    id: 'minigame-bedwars',
    name: '베드워즈',
    description:
      '자신의 침대를 지키면서 상대 팀의 침대를 파괴하세요. 침대가 파괴되면 리스폰할 수 없습니다.',
    category: 'minigame',
    tags: ['미니게임', '베드워즈', 'PvP', '팀전'],
    difficulty: 'normal',
    features: [
      '4팀 대전',
      '자원 생성기',
      '상점 시스템',
      '업그레이드 시스템',
      '다양한 맵',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 120,
    playerCount: { min: 4, max: 16 },
  },
  {
    id: 'minigame-hide-seek',
    name: '숨바꼭질',
    description:
      '블록으로 변신하여 숨거나, 변신한 플레이어들을 찾으세요. 타이머가 끝날 때까지 살아남으면 승리!',
    category: 'minigame',
    tags: ['미니게임', '숨바꼭질', '변신', '생존'],
    difficulty: 'easy',
    features: [
      '블록 변신 시스템',
      '다양한 맵',
      '술래 특수 능력',
      '타운트 시스템',
      '관전 모드',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 60,
    playerCount: { min: 4, max: 24 },
  },
  {
    id: 'minigame-skywars',
    name: '스카이워즈',
    description:
      '공중에 떠있는 섬에서 시작하여 다른 플레이어들과 싸우세요. 마지막 생존자가 승리합니다.',
    category: 'minigame',
    tags: ['미니게임', '스카이워즈', 'PvP', '생존'],
    difficulty: 'normal',
    features: [
      '개인/팀 모드',
      '랜덤 상자 아이템',
      '중앙 섬 보상',
      '테두리 수축',
      '키트 시스템',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 80,
    playerCount: { min: 2, max: 16 },
  },
  {
    id: 'minigame-murder-mystery',
    name: '머더 미스터리',
    description:
      '한 명의 살인자가 모든 시민을 처치하기 전에 찾아내세요. 탐정은 유일하게 활을 가지고 있습니다.',
    category: 'minigame',
    tags: ['미니게임', '추리', '역할', '생존'],
    difficulty: 'easy',
    features: [
      '살인자/탐정/시민 역할',
      '금괴 수집 시스템',
      '단서 시스템',
      '다양한 맵',
      '관전 채팅',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 70,
    playerCount: { min: 4, max: 16 },
  },
  {
    id: 'minigame-tntrun',
    name: 'TNT 런',
    description:
      '밟은 블록이 사라지기 전에 계속 움직이세요! 떨어지면 탈락, 마지막까지 살아남으면 승리!',
    category: 'minigame',
    tags: ['미니게임', 'TNT', '생존', '속도'],
    difficulty: 'easy',
    features: [
      '여러 층 구조',
      '더블점프 아이템',
      '스피드 부스트',
      '자동 리셋',
      '관전 모드',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 30,
    playerCount: { min: 2, max: 20 },
  },
  {
    id: 'minigame-build-battle',
    name: '건축 배틀',
    description:
      '주어진 주제에 맞게 제한 시간 내에 건축하세요. 다른 플레이어들의 투표로 승자가 결정됩니다.',
    category: 'minigame',
    tags: ['미니게임', '건축', '창작', '투표'],
    difficulty: 'normal',
    features: [
      '다양한 주제',
      '투표 시스템',
      '시간 제한',
      '슈퍼 투표',
      '솔로/팀 모드',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 50,
    playerCount: { min: 2, max: 12 },
  },
  {
    id: 'minigame-sumo',
    name: '스모',
    description:
      '작은 링 위에서 상대를 밀어 떨어뜨리세요. 단순하지만 중독성 있는 PvP 게임입니다.',
    category: 'minigame',
    tags: ['미니게임', '스모', 'PvP', '녹아웃'],
    difficulty: 'easy',
    features: [
      '1v1 대전',
      '토너먼트 모드',
      '랭킹 시스템',
      '다양한 아레나',
      '승패 기록',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 25,
    playerCount: { min: 2, max: 16 },
  },
  {
    id: 'minigame-dropper',
    name: '드로퍼',
    description:
      '높은 곳에서 떨어지며 장애물을 피해 물에 안전하게 착지하세요. 난이도가 점점 어려워집니다.',
    category: 'minigame',
    tags: ['미니게임', '드로퍼', '낙하', '회피'],
    difficulty: 'normal',
    features: [
      '30개 이상의 레벨',
      '난이도 선택',
      '체크포인트',
      '타임 어택',
      '숨겨진 레벨',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 60,
    playerCount: { min: 1, max: 20 },
  },
];

// 한국 전통 문화 컨셉
export const koreanTraditionalConcepts: Concept[] = [
  {
    id: 'korean-palace',
    name: '경복궁 탐험',
    description:
      '조선시대 경복궁을 마인크래프트로 재현했습니다. 역사 해설과 함께 궁궐을 탐험해보세요.',
    category: 'korean-traditional',
    tags: ['한국', '전통', '역사', '경복궁', '교육'],
    difficulty: 'easy',
    features: [
      '경복궁 재현',
      '역사 해설 NPC',
      '퀴즈 게임',
      '전통 의상 체험',
      '왕실 생활 체험',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 200,
    playerCount: { min: 1, max: 30 },
  },
  {
    id: 'korean-village',
    name: '전통 마을 생활',
    description:
      '조선시대 전통 마을에서 농사를 짓고, 전통 음식을 만들며 옛 생활을 체험해보세요.',
    category: 'korean-traditional',
    tags: ['한국', '전통', '마을', '농사', '생활'],
    difficulty: 'easy',
    features: [
      '한옥 마을 재현',
      '전통 농사 체험',
      '전통 음식 만들기',
      '세시풍속 이벤트',
      '전통 놀이',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 150,
    playerCount: { min: 1, max: 20 },
  },
  {
    id: 'korean-folklore',
    name: '한국 전래동화 세계',
    description:
      '흥부와 놀부, 콩쥐팥쥐, 해와 달이 된 오누이 등 한국 전래동화 속 세계를 탐험합니다.',
    category: 'korean-traditional',
    tags: ['한국', '전래동화', '스토리', '모험'],
    difficulty: 'normal',
    features: [
      '전래동화 스토리 모드',
      '인터랙티브 스토리텔링',
      '캐릭터 만남',
      '퀘스트 시스템',
      '도덕적 선택',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 180,
    playerCount: { min: 1, max: 10 },
  },
];

// 미래 도시 컨셉
export const futureCityConcepts: Concept[] = [
  {
    id: 'future-cyberpunk',
    name: '사이버펑크 시티',
    description:
      '네온사인이 빛나는 미래 도시에서 해커가 되어 임무를 수행하세요.',
    category: 'future-city',
    tags: ['미래', '사이버펑크', 'SF', '해킹', '모험'],
    difficulty: 'hard',
    features: [
      '네온 도시 구현',
      '해킹 미니게임',
      '스토리 퀘스트',
      '사이버웨어 시스템',
      '파벌 시스템',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 200,
    playerCount: { min: 1, max: 16 },
  },
  {
    id: 'future-eco-city',
    name: '에코 시티 2100',
    description:
      '친환경 미래 도시를 건설하고 관리하세요. 재생 에너지와 자원 순환 시스템을 구축해야 합니다.',
    category: 'future-city',
    tags: ['미래', '친환경', '건설', '관리'],
    difficulty: 'normal',
    features: [
      '태양광/풍력 발전',
      '자원 순환 시스템',
      '시민 만족도',
      '환경 점수',
      '재해 이벤트',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 160,
    playerCount: { min: 1, max: 10 },
  },
  {
    id: 'future-space-colony',
    name: '우주 식민지',
    description:
      '화성에 인류의 새로운 거주지를 건설하세요. 산소, 물, 식량을 생산하고 기지를 확장해야 합니다.',
    category: 'future-city',
    tags: ['미래', '우주', '화성', '건설', 'SF'],
    difficulty: 'hard',
    features: [
      '화성 환경 구현',
      '산소/물/식량 관리',
      '기지 확장',
      '우주선 제작',
      '외계 생명체 탐사',
    ],
    minecraftVersion: '1.21',
    estimatedBuildTime: 180,
    playerCount: { min: 1, max: 8 },
  },
];

export { minigameConcepts, koreanTraditionalConcepts, futureCityConcepts };
export default minigameConcepts;
