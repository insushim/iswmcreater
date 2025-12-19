import { GoogleGenerativeAI, GenerativeModel, GenerateContentResult } from '@google/generative-ai';
import { Concept, GeneratorOptions, ChatMessage } from '@/types';

let genAI: GoogleGenerativeAI | null = null;
let model: GenerativeModel | null = null;

export function initializeGemini(apiKey: string): void {
  genAI = new GoogleGenerativeAI(apiKey);
  model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });
}

export function getModel(): GenerativeModel {
  if (!model) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not set');
    }
    initializeGemini(apiKey);
  }
  return model!;
}

export async function generateMapContent(
  concept: Concept,
  options: GeneratorOptions,
  customPrompt?: string
): Promise<string> {
  const model = getModel();

  const prompt = buildGenerationPrompt(concept, options, customPrompt);

  try {
    const result: GenerateContentResult = await model.generateContent(prompt);
    const response = result.response;
    return response.text();
  } catch (error) {
    console.error('Gemini API Error:', error);
    throw new Error('맵 생성 중 오류가 발생했습니다.');
  }
}

export async function chat(
  messages: ChatMessage[],
  context?: { concept?: Concept; options?: GeneratorOptions }
): Promise<string> {
  const model = getModel();

  const systemPrompt = buildChatSystemPrompt(context);
  const conversationHistory = messages.map((msg) => ({
    role: msg.role === 'user' ? 'user' : 'model',
    parts: [{ text: msg.content }],
  }));

  try {
    const chat = model.startChat({
      history: [
        { role: 'user', parts: [{ text: systemPrompt }] },
        { role: 'model', parts: [{ text: '네, 이해했습니다. 마인크래프트 맵 생성을 도와드리겠습니다.' }] },
        ...conversationHistory.slice(0, -1),
      ],
    });

    const lastMessage = messages[messages.length - 1];
    const result = await chat.sendMessage(lastMessage.content);
    return result.response.text();
  } catch (error) {
    console.error('Gemini Chat Error:', error);
    throw new Error('채팅 처리 중 오류가 발생했습니다.');
  }
}

function buildGenerationPrompt(
  concept: Concept,
  options: GeneratorOptions,
  customPrompt?: string
): string {
  return `당신은 마인크래프트 데이터팩 및 맵 생성 전문가입니다.
다음 정보를 바탕으로 마인크래프트 데이터팩 코드를 생성해주세요.

## 컨셉 정보
- 이름: ${concept.name}
- 설명: ${concept.description}
- 카테고리: ${concept.category}
- 태그: ${concept.tags.join(', ')}
- 난이도: ${concept.difficulty}
- 기능: ${concept.features.join(', ')}

## 생성 옵션
- 월드 이름: ${options.worldName}
- 게임 난이도: ${options.difficulty}
- 맵 크기: ${options.size}
- 플레이어 수: ${options.playerCount.min}~${options.playerCount.max}명
- 스코어보드 포함: ${options.includeScoreboard ? '예' : '아니오'}
- 효과 포함: ${options.includeEffects ? '예' : '아니오'}
- 게임 규칙 포함: ${options.includeRules ? '예' : '아니오'}

${customPrompt ? `## 추가 요청사항\n${customPrompt}` : ''}

## 출력 형식
다음 JSON 형식으로 응답해주세요:

\`\`\`json
{
  "namespace": "생성된_네임스페이스",
  "description": "데이터팩 설명",
  "scoreboards": [
    { "name": "스코어보드명", "criteria": "dummy", "displayName": "표시명" }
  ],
  "teams": [
    { "name": "팀명", "displayName": "표시명", "color": "색상" }
  ],
  "functions": {
    "load": ["초기화 명령어들..."],
    "tick": ["매틱 실행 명령어들..."],
    "기타함수명": ["명령어들..."]
  },
  "structures": [
    {
      "name": "구조물명",
      "description": "구조물 설명",
      "buildCommands": ["setblock/fill 명령어들..."]
    }
  ]
}
\`\`\`

주의사항:
1. 모든 명령어는 마인크래프트 1.21 버전에 호환되어야 합니다.
2. 한국어 메시지를 사용해주세요.
3. 완전하고 실행 가능한 코드를 생성해주세요.
4. 코드 내에 주석을 포함해주세요.`;
}

function buildChatSystemPrompt(context?: { concept?: Concept; options?: GeneratorOptions }): string {
  let prompt = `당신은 마인크래프트 맵 생성을 도와주는 AI 어시스턴트입니다.
사용자의 요청에 따라 맵 컨셉, 기능, 명령어 등을 제안하고 수정할 수 있습니다.

응답 규칙:
1. 한국어로 친절하게 응답해주세요.
2. 마인크래프트 명령어를 제안할 때는 코드 블록을 사용해주세요.
3. 사용자가 수정을 요청하면 구체적인 변경 사항을 제안해주세요.
4. 맵 기능이나 게임 메카닉에 대해 설명할 때는 예시를 포함해주세요.`;

  if (context?.concept) {
    prompt += `\n\n현재 선택된 컨셉:
- 이름: ${context.concept.name}
- 설명: ${context.concept.description}
- 카테고리: ${context.concept.category}`;
  }

  if (context?.options) {
    prompt += `\n\n현재 설정:
- 월드 이름: ${context.options.worldName}
- 난이도: ${context.options.difficulty}
- 맵 크기: ${context.options.size}`;
  }

  return prompt;
}

export function parseGeneratedContent(response: string): {
  namespace: string;
  description: string;
  scoreboards: Array<{ name: string; criteria: string; displayName?: string }>;
  teams: Array<{ name: string; displayName: string; color: string }>;
  functions: Record<string, string[]>;
  structures: Array<{ name: string; description: string; buildCommands: string[] }>;
} {
  const jsonMatch = response.match(/```json\n?([\s\S]*?)\n?```/);
  if (!jsonMatch) {
    throw new Error('생성된 응답에서 JSON을 찾을 수 없습니다.');
  }

  try {
    return JSON.parse(jsonMatch[1]);
  } catch (error) {
    throw new Error('생성된 JSON 파싱 중 오류가 발생했습니다.');
  }
}
