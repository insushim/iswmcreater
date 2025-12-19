'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGeneratorStore } from '@/store/generatorStore';
import { Concept, GeneratorOptions, GenerationStep } from '@/types';
import { ConceptSelector } from '@/components/concept';
import { StepIndicator, MiniStepIndicator } from './StepIndicator';
import { OptionsPanel } from './OptionsPanel';
import { AIChat } from './AIChat';
import { GenerationProgress } from './GenerationProgress';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

const wizardSteps = [
  {
    id: 'concept-selection' as GenerationStep,
    title: '컨셉 선택',
    description: '생성할 맵의 컨셉을 선택하세요',
    icon: '🎯',
  },
  {
    id: 'options' as GenerationStep,
    title: '옵션 설정',
    description: '맵의 세부 설정을 조정하세요',
    icon: '⚙️',
  },
  {
    id: 'customization' as GenerationStep,
    title: 'AI 커스터마이징',
    description: 'AI와 대화하며 맵을 커스터마이징하세요',
    icon: '🤖',
  },
  {
    id: 'generation' as GenerationStep,
    title: '생성',
    description: '맵을 생성합니다',
    icon: '⚡',
  },
  {
    id: 'preview' as GenerationStep,
    title: '미리보기',
    description: '생성된 맵을 확인하세요',
    icon: '👁️',
  },
];

export function GeneratorWizard() {
  const {
    currentStep,
    selectedConcept,
    options,
    progress,
    chatMessages,
    isGenerating,
    error,
    setCurrentStep,
    setSelectedConcept,
    setOptions,
    addChatMessage,
    startGeneration,
    setProgress,
    setGenerating,
    setError,
    reset,
  } = useGeneratorStore();

  const [isChatLoading, setIsChatLoading] = useState(false);

  const currentStepIndex = wizardSteps.findIndex((s) => s.id === currentStep);
  const completedSteps = wizardSteps.slice(0, currentStepIndex).map((s) => s.id);

  const canGoNext = useCallback(() => {
    switch (currentStep) {
      case 'concept-selection':
        return selectedConcept !== null;
      case 'options':
        return options !== null && options.worldName.trim() !== '';
      case 'customization':
        return true;
      case 'generation':
        return progress.stage === 'complete';
      default:
        return false;
    }
  }, [currentStep, selectedConcept, options, progress]);

  const goToNextStep = () => {
    const nextIndex = currentStepIndex + 1;
    if (nextIndex < wizardSteps.length) {
      setCurrentStep(wizardSteps[nextIndex].id);
    }
  };

  const goToPrevStep = () => {
    const prevIndex = currentStepIndex - 1;
    if (prevIndex >= 0) {
      setCurrentStep(wizardSteps[prevIndex].id);
    }
  };

  const handleConceptSelect = (concept: Concept) => {
    setSelectedConcept(concept);
    // 기본 옵션 설정
    if (!options) {
      setOptions({
        worldName: concept.name,
        concept,
        difficulty: concept.difficulty,
        size: 'medium',
        playerCount: concept.playerCount || { min: 1, max: 10 },
        includeRules: true,
        includeScoreboard: true,
        includeEffects: true,
        customizations: {},
      });
    }
  };

  const handleOptionsChange = (newOptions: GeneratorOptions) => {
    setOptions(newOptions);
  };

  const handleSendMessage = async (message: string) => {
    setIsChatLoading(true);
    addChatMessage({
      id: `user-${Date.now()}`,
      role: 'user',
      content: message,
      timestamp: new Date(),
    });

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...chatMessages, { role: 'user', content: message }],
          context: { concept: selectedConcept, options },
        }),
      });

      if (!response.ok) throw new Error('채팅 요청 실패');

      const data = await response.json();
      addChatMessage({
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: data.response,
        timestamp: new Date(),
      });
    } catch (err) {
      addChatMessage({
        id: `error-${Date.now()}`,
        role: 'assistant',
        content: '죄송합니다, 오류가 발생했습니다. 다시 시도해주세요.',
        timestamp: new Date(),
      });
    } finally {
      setIsChatLoading(false);
    }
  };

  const handleStartGeneration = async () => {
    if (!selectedConcept || !options) return;

    setGenerating(true);
    setError(null);
    startGeneration();

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          concept: selectedConcept,
          options,
          chatHistory: chatMessages,
        }),
      });

      if (!response.ok) throw new Error('생성 요청 실패');

      // 스트리밍 응답 처리
      const reader = response.body?.getReader();
      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const text = new TextDecoder().decode(value);
          const lines = text.split('\n').filter(Boolean);

          for (const line of lines) {
            try {
              const update = JSON.parse(line);
              setProgress(update);
            } catch {
              // JSON 파싱 실패 무시
            }
          }
        }
      }

      setProgress({
        stage: 'complete',
        progress: 100,
        message: '맵 생성이 완료되었습니다!',
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : '알 수 없는 오류');
      setProgress({
        stage: 'error',
        progress: 0,
        message: '생성 중 오류가 발생했습니다.',
        error: err instanceof Error ? err.message : '알 수 없는 오류',
      });
    } finally {
      setGenerating(false);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 'concept-selection':
        return (
          <ConceptSelector
            selectedConcept={selectedConcept}
            onSelectConcept={handleConceptSelect}
          />
        );

      case 'options':
        if (!selectedConcept || !options) {
          return <div>컨셉을 먼저 선택해주세요.</div>;
        }
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-bold text-white mb-4">맵 설정</h3>
              <OptionsPanel
                concept={selectedConcept}
                options={options}
                onOptionsChange={handleOptionsChange}
              />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-4">선택된 컨셉</h3>
              <Card variant="glass" className="p-4">
                <div className="space-y-3">
                  <h4 className="font-bold text-lg text-white">{selectedConcept.name}</h4>
                  <p className="text-gray-400 text-sm">{selectedConcept.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedConcept.features.map((feature, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 bg-gray-700/50 rounded text-xs text-gray-300"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            </div>
          </div>
        );

      case 'customization':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
            <div className="lg:col-span-2">
              <Card variant="glass" className="h-full overflow-hidden">
                <AIChat
                  messages={chatMessages}
                  onSendMessage={handleSendMessage}
                  isLoading={isChatLoading}
                  concept={selectedConcept || undefined}
                  options={options || undefined}
                />
              </Card>
            </div>
            <div>
              <Card variant="glass" className="p-4">
                <h4 className="font-bold text-white mb-3">현재 설정 요약</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">컨셉</span>
                    <span className="text-white">{selectedConcept?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">월드 이름</span>
                    <span className="text-white">{options?.worldName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">난이도</span>
                    <span className="text-white">{options?.difficulty}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">맵 크기</span>
                    <span className="text-white">{options?.size}</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        );

      case 'generation':
        return (
          <div className="max-w-lg mx-auto">
            <Card variant="glass" className="p-8">
              {progress.stage === 'idle' ? (
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-emerald-500/20 flex items-center justify-center">
                    <span className="text-4xl">🚀</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">생성 준비 완료</h3>
                  <p className="text-gray-400 mb-6">
                    아래 버튼을 눌러 맵 생성을 시작하세요.
                  </p>
                  <Button
                    variant="minecraft"
                    size="lg"
                    onClick={handleStartGeneration}
                    disabled={isGenerating}
                  >
                    맵 생성 시작
                  </Button>
                </div>
              ) : (
                <GenerationProgress
                  progress={progress}
                  onCancel={() => {
                    setGenerating(false);
                    setProgress({ stage: 'idle', progress: 0, message: '' });
                  }}
                />
              )}
            </Card>
          </div>
        );

      case 'preview':
        return (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-emerald-500/20 flex items-center justify-center">
              <span className="text-5xl">🎉</span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">맵 생성 완료!</h3>
            <p className="text-gray-400 mb-8">
              생성된 맵을 다운로드하거나 미리보기할 수 있습니다.
            </p>
            <div className="flex gap-4 justify-center">
              <Button variant="outline" size="lg">
                3D 미리보기
              </Button>
              <Button variant="minecraft" size="lg">
                데이터팩 다운로드
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen">
      {/* 상단 진행 바 */}
      <div className="sticky top-0 z-50 bg-gray-900/95 backdrop-blur-lg border-b border-gray-800 py-4 px-6">
        <div className="max-w-6xl mx-auto">
          <StepIndicator
            steps={wizardSteps}
            currentStep={currentStep}
            completedSteps={completedSteps}
            onStepClick={(stepId) => {
              const stepIndex = wizardSteps.findIndex((s) => s.id === stepId);
              if (stepIndex <= currentStepIndex) {
                setCurrentStep(stepId as GeneratorStep);
              }
            }}
          />
        </div>
      </div>

      {/* 메인 콘텐츠 */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderStepContent()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 하단 네비게이션 */}
      <div className="sticky bottom-0 bg-gray-900/95 backdrop-blur-lg border-t border-gray-800 py-4 px-6">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <Button
            variant="ghost"
            onClick={goToPrevStep}
            disabled={currentStepIndex === 0}
          >
            <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            이전
          </Button>

          <div className="text-sm text-gray-400">
            {currentStepIndex + 1} / {wizardSteps.length}
          </div>

          {currentStep !== 'preview' && (
            <Button
              variant="minecraft"
              onClick={goToNextStep}
              disabled={!canGoNext()}
            >
              {currentStep === 'generation' ? '완료' : '다음'}
              <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Button>
          )}

          {currentStep === 'preview' && (
            <Button variant="outline" onClick={reset}>
              새 맵 생성하기
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

export default GeneratorWizard;
