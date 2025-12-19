import { NextRequest, NextResponse } from 'next/server';
import { generateMapContent, parseGeneratedContent } from '@/lib/ai/gemini';
import { createDatapack, createLoadFunction, createTickFunction, createLoadTag, createTickTag, datapackToFiles, generateInitCommands } from '@/lib/minecraft/datapack';
import { Concept, GeneratorOptions, ChatMessage, MinecraftCommand } from '@/types';

interface GenerateRequest {
  concept: Concept;
  options: GeneratorOptions;
  chatHistory?: ChatMessage[];
}

export async function POST(request: NextRequest) {
  try {
    const body: GenerateRequest = await request.json();
    const { concept, options, chatHistory } = body;

    // 스트리밍 응답 설정
    const encoder = new TextEncoder();
    const stream = new TransformStream();
    const writer = stream.writable.getWriter();

    const sendProgress = async (stage: string, progress: number, message: string, details?: string[]) => {
      const data = JSON.stringify({ stage, progress, message, details });
      await writer.write(encoder.encode(data + '\n'));
    };

    // 비동기로 생성 프로세스 실행
    (async () => {
      try {
        // 1. 분석 단계
        await sendProgress('analyzing', 10, '컨셉과 옵션을 분석하고 있습니다...', [
          `컨셉: ${concept.name}`,
          `난이도: ${options.difficulty}`,
          `맵 크기: ${options.size}`,
        ]);

        await new Promise((resolve) => setTimeout(resolve, 1000));

        // 2. AI 생성 단계
        await sendProgress('generating', 25, 'AI가 데이터팩을 생성하고 있습니다...');

        // 채팅 히스토리에서 커스터마이징 내용 추출
        const customPrompt = chatHistory
          ?.filter((msg) => msg.role === 'assistant')
          .map((msg) => msg.content)
          .join('\n');

        const generatedContent = await generateMapContent(concept, options, customPrompt);

        await sendProgress('generating', 40, 'AI 응답을 파싱하고 있습니다...');

        const parsedContent = parseGeneratedContent(generatedContent);

        // 3. 구조물 생성 단계
        await sendProgress('building-structures', 50, '구조물을 생성하고 있습니다...', [
          `${parsedContent.structures?.length || 0}개의 구조물 생성`,
        ]);

        await new Promise((resolve) => setTimeout(resolve, 800));

        // 4. 함수 생성 단계
        await sendProgress('creating-functions', 65, '명령어 함수를 생성하고 있습니다...', [
          `${Object.keys(parsedContent.functions || {}).length}개의 함수 생성`,
        ]);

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

        // 추가 로드 명령어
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

        await new Promise((resolve) => setTimeout(resolve, 500));

        // 5. 스코어보드 설정 단계
        await sendProgress('setting-up-scoreboards', 80, '스코어보드를 설정하고 있습니다...', [
          `${parsedContent.scoreboards?.length || 0}개의 스코어보드 생성`,
          `${parsedContent.teams?.length || 0}개의 팀 생성`,
        ]);

        await new Promise((resolve) => setTimeout(resolve, 500));

        // 6. 마무리 단계
        await sendProgress('finalizing', 95, '생성을 마무리하고 있습니다...');

        // 파일 구조 생성
        const files = datapackToFiles(datapack);

        await new Promise((resolve) => setTimeout(resolve, 300));

        // 7. 완료
        await sendProgress('complete', 100, '맵 생성이 완료되었습니다!', [
          `총 ${files.length}개의 파일 생성`,
          `네임스페이스: ${parsedContent.namespace}`,
        ]);

        await writer.close();
      } catch (error) {
        console.error('Generation error:', error);
        await sendProgress(
          'error',
          0,
          '생성 중 오류가 발생했습니다.',
          undefined
        );
        await writer.close();
      }
    })();

    return new Response(stream.readable, {
      headers: {
        'Content-Type': 'application/json',
        'Transfer-Encoding': 'chunked',
      },
    });
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: '요청 처리 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
