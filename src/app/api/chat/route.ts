import { NextRequest, NextResponse } from 'next/server';
import { chat } from '@/lib/ai/gemini';
import { ChatMessage, Concept, GeneratorOptions } from '@/types';

interface ChatRequest {
  messages: Array<{ role: 'user' | 'assistant'; content: string }>;
  context?: {
    concept?: Concept;
    options?: GeneratorOptions;
  };
}

export async function POST(request: NextRequest) {
  try {
    const body: ChatRequest = await request.json();
    const { messages, context } = body;

    // 메시지 형식 변환
    const formattedMessages: ChatMessage[] = messages.map((msg, index) => ({
      id: `msg-${Date.now()}-${index}`,
      role: msg.role,
      content: msg.content,
      timestamp: new Date(),
    }));

    // AI 응답 생성
    const response = await chat(formattedMessages, context);

    return NextResponse.json({ response });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: '채팅 처리 중 오류가 발생했습니다.', response: '죄송합니다, 오류가 발생했습니다. 다시 시도해주세요.' },
      { status: 500 }
    );
  }
}
