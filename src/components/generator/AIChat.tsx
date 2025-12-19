'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChatMessage, Concept, GeneratorOptions } from '@/types';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils/cn';

interface AIChatProps {
  messages: ChatMessage[];
  onSendMessage: (message: string) => Promise<void>;
  isLoading?: boolean;
  concept?: Concept;
  options?: GeneratorOptions;
}

const suggestedPrompts = [
  '이 맵에 보스 몬스터를 추가해주세요',
  '난이도를 더 어렵게 조정해주세요',
  '파티클 효과를 더 화려하게 해주세요',
  '배경 음악 추천해주세요',
  '히든 아이템을 추가해주세요',
  '타이머 시스템을 추가해주세요',
];

export function AIChat({
  messages,
  onSendMessage,
  isLoading = false,
  concept,
  options,
}: AIChatProps) {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const message = input.trim();
    setInput('');
    await onSendMessage(message);
  };

  const handleSuggestionClick = async (suggestion: string) => {
    if (isLoading) return;
    await onSendMessage(suggestion);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* 헤더 */}
      <div className="flex items-center gap-3 p-4 border-b border-gray-700">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center">
          <span className="text-lg">🤖</span>
        </div>
        <div>
          <h3 className="font-bold text-white">AI 어시스턴트</h3>
          <p className="text-xs text-gray-400">맵 생성을 도와드립니다</p>
        </div>
        {concept && (
          <div className="ml-auto px-3 py-1 bg-gray-700/50 rounded-full text-xs text-gray-300">
            {concept.name}
          </div>
        )}
      </div>

      {/* 메시지 영역 */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <WelcomeMessage
            concept={concept}
            onSuggestionClick={handleSuggestionClick}
          />
        ) : (
          <AnimatePresence initial={false}>
            {messages.map((message, index) => (
              <ChatBubble key={index} message={message} />
            ))}
          </AnimatePresence>
        )}

        {isLoading && <TypingIndicator />}

        <div ref={messagesEndRef} />
      </div>

      {/* 추천 프롬프트 */}
      {messages.length > 0 && messages.length < 6 && !isLoading && (
        <div className="px-4 pb-2">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {suggestedPrompts.slice(0, 3).map((prompt, index) => (
              <button
                key={index}
                onClick={() => handleSuggestionClick(prompt)}
                className="flex-shrink-0 px-3 py-1.5 text-xs bg-gray-700/50 hover:bg-gray-700 text-gray-300 rounded-full transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 입력 영역 */}
      <form onSubmit={handleSubmit} className="p-4 border-t border-gray-700">
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="메시지를 입력하세요..."
              rows={1}
              disabled={isLoading}
              className={cn(
                'w-full px-4 py-3 pr-12 bg-gray-800 border border-gray-700 rounded-xl',
                'text-white placeholder-gray-500 resize-none',
                'focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500',
                'disabled:opacity-50 disabled:cursor-not-allowed',
                'max-h-32 overflow-y-auto'
              )}
              style={{
                height: 'auto',
                minHeight: '48px',
              }}
            />
            <span className="absolute right-3 bottom-3 text-xs text-gray-500">
              {input.length}/1000
            </span>
          </div>
          <Button
            type="submit"
            variant="minecraft"
            disabled={!input.trim() || isLoading}
            className="h-12 w-12 p-0"
          >
            {isLoading ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
              </motion.div>
            ) : (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                />
              </svg>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}

// 채팅 버블 컴포넌트
function ChatBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className={cn('flex gap-3', isUser ? 'flex-row-reverse' : 'flex-row')}
    >
      {/* 아바타 */}
      <div
        className={cn(
          'w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center',
          isUser
            ? 'bg-blue-600'
            : 'bg-gradient-to-br from-emerald-500 to-cyan-500'
        )}
      >
        <span className="text-sm">{isUser ? '👤' : '🤖'}</span>
      </div>

      {/* 메시지 */}
      <div
        className={cn(
          'max-w-[80%] px-4 py-3 rounded-2xl',
          isUser
            ? 'bg-blue-600 text-white rounded-tr-sm'
            : 'bg-gray-700 text-gray-100 rounded-tl-sm'
        )}
      >
        <div className="text-sm whitespace-pre-wrap">{message.content}</div>
        <div
          className={cn(
            'text-xs mt-1',
            isUser ? 'text-blue-200' : 'text-gray-400'
          )}
        >
          {new Date(message.timestamp).toLocaleTimeString('ko-KR', {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </div>
      </div>
    </motion.div>
  );
}

// 환영 메시지
function WelcomeMessage({
  concept,
  onSuggestionClick,
}: {
  concept?: Concept;
  onSuggestionClick: (suggestion: string) => void;
}) {
  return (
    <div className="text-center py-8">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center"
      >
        <span className="text-4xl">🤖</span>
      </motion.div>

      <h3 className="text-xl font-bold text-white mb-2">
        AI 어시스턴트가 도와드립니다
      </h3>
      <p className="text-gray-400 mb-6">
        {concept
          ? `"${concept.name}" 맵 생성을 위해 무엇이든 질문해주세요.`
          : '맵 생성에 대해 무엇이든 질문해주세요.'}
      </p>

      <div className="space-y-2">
        <p className="text-sm text-gray-500 mb-3">이런 것들을 물어볼 수 있어요:</p>
        <div className="flex flex-wrap justify-center gap-2">
          {suggestedPrompts.slice(0, 4).map((prompt, index) => (
            <button
              key={index}
              onClick={() => onSuggestionClick(prompt)}
              className="px-4 py-2 bg-gray-700/50 hover:bg-gray-700 text-gray-300 rounded-full text-sm transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// 타이핑 인디케이터
function TypingIndicator() {
  return (
    <div className="flex gap-3">
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 flex-shrink-0 flex items-center justify-center">
        <span className="text-sm">🤖</span>
      </div>
      <div className="px-4 py-3 bg-gray-700 rounded-2xl rounded-tl-sm">
        <div className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 bg-gray-400 rounded-full"
              animate={{ y: [0, -5, 0] }}
              transition={{
                duration: 0.6,
                repeat: Infinity,
                delay: i * 0.15,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default AIChat;
