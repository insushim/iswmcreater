import { NextRequest, NextResponse } from 'next/server';
import JSZip from 'jszip';
import { generateMapContent, parseGeneratedContent } from '@/lib/ai/gemini';
import {
  createDatapack,
  createLoadFunction,
  createTickFunction,
  createLoadTag,
  createTickTag,
  datapackToFiles,
  generateInitCommands,
} from '@/lib/minecraft/datapack';
import { Concept, GeneratorOptions, ChatMessage, MinecraftCommand } from '@/types';

interface ExportRequest {
  concept: Concept;
  options: GeneratorOptions;
  chatHistory?: ChatMessage[];
  format?: 'zip' | 'json';
}

export async function POST(request: NextRequest) {
  try {
    const body: ExportRequest = await request.json();
    const { concept, options, chatHistory, format = 'zip' } = body;

    // 채팅 히스토리에서 커스터마이징 내용 추출
    const customPrompt = chatHistory
      ?.filter((msg) => msg.role === 'assistant')
      .map((msg) => msg.content)
      .join('\n');

    // AI로 콘텐츠 생성
    const generatedContent = await generateMapContent(concept, options, customPrompt);
    const parsedContent = parseGeneratedContent(generatedContent);

    // 데이터팩 생성
    const datapack = createDatapack(parsedContent.namespace, parsedContent.description);

    // 스코어보드와 팀 설정
    if (parsedContent.scoreboards) {
      datapack.scoreboards = parsedContent.scoreboards;
    }
    if (parsedContent.teams) {
      datapack.teams = parsedContent.teams;
    }

    // 초기화 명령어 생성
    const initCommands = generateInitCommands(
      datapack.scoreboards || [],
      datapack.teams || []
    );

    // 로드 명령어
    const loadCommands: MinecraftCommand[] = [
      ...initCommands,
      ...(parsedContent.functions?.load?.map((cmd: string) => ({
        type: 'raw' as const,
        command: cmd,
      })) || []),
    ];

    // 틱 명령어
    const tickCommands: MinecraftCommand[] = parsedContent.functions?.tick?.map(
      (cmd: string) => ({
        type: 'raw' as const,
        command: cmd,
      })
    ) || [];

    // 함수 추가
    datapack.functions = [
      createLoadFunction(parsedContent.namespace, loadCommands),
      createTickFunction(parsedContent.namespace, tickCommands),
    ];

    // 기타 함수 추가
    for (const [funcName, commands] of Object.entries(parsedContent.functions || {})) {
      if (funcName !== 'load' && funcName !== 'tick') {
        datapack.functions.push({
          name: funcName,
          namespace: parsedContent.namespace,
          commands: (commands as string[]).map((cmd) => ({
            type: 'raw' as const,
            command: cmd,
          })),
        });
      }
    }

    // 태그 추가
    datapack.tags = {
      ...datapack.tags,
      functions: {
        tick: createTickTag(parsedContent.namespace),
        load: createLoadTag(parsedContent.namespace),
      },
    };

    // 구조물 정보를 함수로 변환하여 추가 (있는 경우)
    if (parsedContent.structures && parsedContent.structures.length > 0) {
      for (const structure of parsedContent.structures) {
        if (structure.buildCommands && structure.buildCommands.length > 0) {
          datapack.functions.push({
            name: `build_${structure.name.toLowerCase().replace(/\s+/g, '_')}`,
            namespace: parsedContent.namespace,
            commands: structure.buildCommands.map((cmd) => ({
              type: 'raw' as const,
              command: cmd,
            })),
            description: structure.description,
          });
        }
      }
    }

    // 파일 구조 생성
    const files = datapackToFiles(datapack);

    if (format === 'json') {
      // JSON 형식으로 반환
      return NextResponse.json({
        datapack,
        files,
        metadata: {
          conceptName: concept.name,
          worldName: options.worldName,
          namespace: parsedContent.namespace,
          fileCount: files.length,
          createdAt: new Date().toISOString(),
        },
      });
    }

    // ZIP 파일 생성
    const zip = new JSZip();

    // 루트 폴더 이름
    const rootFolder = `${options.worldName.replace(/[^a-zA-Z0-9가-힣]/g, '_')}_datapack`;

    // 파일 추가
    for (const file of files) {
      zip.file(`${rootFolder}/${file.path}`, file.content);
    }

    // README 추가
    const readme = `# ${options.worldName}

## 개요
이 데이터팩은 마인크래프트 AI 맵 생성기로 생성되었습니다.

### 컨셉
- **이름**: ${concept.name}
- **카테고리**: ${concept.category}
- **난이도**: ${concept.difficulty}

### 설정
- **월드 이름**: ${options.worldName}
- **게임 난이도**: ${options.difficulty}
- **맵 크기**: ${options.size}
- **플레이어 수**: ${options.playerCount.min}~${options.playerCount.max}명

## 설치 방법
1. 이 폴더를 마인크래프트 월드의 datapacks 폴더에 복사합니다.
2. 게임에서 /reload 명령어를 실행합니다.
3. 자동으로 데이터팩이 로드됩니다.

## 기능
${concept.features.map((f) => `- ${f}`).join('\n')}

## 스코어보드
${parsedContent.scoreboards?.map((s) => `- ${s.name}: ${s.displayName || s.name}`).join('\n') || '없음'}

## 팀
${parsedContent.teams?.map((t) => `- ${t.name}: ${t.displayName}`).join('\n') || '없음'}

---
생성일: ${new Date().toLocaleString('ko-KR')}
마인크래프트 버전: 1.21+
`;

    zip.file(`${rootFolder}/README.md`, readme);

    // ZIP 생성
    const zipBuffer = await zip.generateAsync({
      type: 'arraybuffer',
      compression: 'DEFLATE',
      compressionOptions: { level: 9 },
    });

    // 응답 반환
    return new Response(zipBuffer, {
      headers: {
        'Content-Type': 'application/zip',
        'Content-Disposition': `attachment; filename="${rootFolder}.zip"`,
      },
    });
  } catch (error) {
    console.error('Export API error:', error);
    return NextResponse.json(
      { error: '내보내기 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
