'use client';

import { motion } from 'framer-motion';
import { GenerationProgress as GenerationProgressType } from '@/types';
import { Progress } from '@/components/ui/Progress';
import { cn } from '@/lib/utils/cn';

interface GenerationProgressProps {
  progress: GenerationProgressType;
  onCancel?: () => void;
}

const stageInfo: Record<
  GenerationProgressType['stage'],
  { label: string; icon: string; description: string }
> = {
  idle: {
    label: '대기 중',
    icon: '⏸️',
    description: '생성을 시작해주세요',
  },
  analyzing: {
    label: '분석 중',
    icon: '🔍',
    description: '컨셉과 옵션을 분석하고 있습니다',
  },
  generating: {
    label: '생성 중',
    icon: '⚡',
    description: 'AI가 데이터팩을 생성하고 있습니다',
  },
  'building-structures': {
    label: '구조물 생성',
    icon: '🏗️',
    description: '구조물과 건물을 생성하고 있습니다',
  },
  'creating-functions': {
    label: '함수 생성',
    icon: '📝',
    description: '명령어 함수를 작성하고 있습니다',
  },
  'setting-up-scoreboards': {
    label: '스코어보드 설정',
    icon: '📊',
    description: '스코어보드와 팀을 설정하고 있습니다',
  },
  finalizing: {
    label: '마무리 중',
    icon: '✨',
    description: '생성을 마무리하고 있습니다',
  },
  complete: {
    label: '완료',
    icon: '✅',
    description: '맵 생성이 완료되었습니다!',
  },
  error: {
    label: '오류 발생',
    icon: '❌',
    description: '생성 중 오류가 발생했습니다',
  },
};

export function GenerationProgress({ progress, onCancel }: GenerationProgressProps) {
  const currentStage = stageInfo[progress.stage];
  const isComplete = progress.stage === 'complete';
  const isError = progress.stage === 'error';
  const isIdle = progress.stage === 'idle';

  return (
    <div className="space-y-6">
      {/* 메인 프로그레스 */}
      <div className="text-center">
        {/* 아이콘 */}
        <motion.div
          key={progress.stage}
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className={cn(
            'w-20 h-20 mx-auto mb-4 rounded-2xl flex items-center justify-center text-4xl',
            isComplete && 'bg-emerald-500/20',
            isError && 'bg-red-500/20',
            !isComplete && !isError && 'bg-gray-700/50'
          )}
        >
          {currentStage.icon}
        </motion.div>

        {/* 상태 텍스트 */}
        <motion.h3
          key={`label-${progress.stage}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            'text-xl font-bold mb-2',
            isComplete && 'text-emerald-400',
            isError && 'text-red-400',
            !isComplete && !isError && 'text-white'
          )}
        >
          {currentStage.label}
        </motion.h3>

        <p className="text-gray-400">{progress.message || currentStage.description}</p>
      </div>

      {/* 프로그레스 바 */}
      {!isIdle && (
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">진행률</span>
            <span className="text-white font-medium">{Math.round(progress.progress)}%</span>
          </div>
          <Progress
            value={progress.progress}
            variant={isError ? 'default' : 'success'}
            size="lg"
            animated={!isComplete && !isError}
          />
        </div>
      )}

      {/* 스테이지 인디케이터 */}
      {!isIdle && !isComplete && !isError && (
        <div className="grid grid-cols-6 gap-1">
          {Object.entries(stageInfo)
            .filter(([key]) => !['idle', 'complete', 'error'].includes(key))
            .map(([key, info], index) => {
              const stageKeys = Object.keys(stageInfo).filter(
                (k) => !['idle', 'complete', 'error'].includes(k)
              );
              const currentIndex = stageKeys.indexOf(progress.stage);
              const isActive = key === progress.stage;
              const isPassed = index < currentIndex;

              return (
                <div
                  key={key}
                  className={cn(
                    'flex flex-col items-center gap-1 p-2 rounded-lg transition-all',
                    isActive && 'bg-emerald-500/20',
                    isPassed && 'opacity-50'
                  )}
                >
                  <span className="text-lg">{info.icon}</span>
                  <span
                    className={cn(
                      'text-[10px] text-center',
                      isActive ? 'text-emerald-400' : 'text-gray-500'
                    )}
                  >
                    {info.label}
                  </span>
                </div>
              );
            })}
        </div>
      )}

      {/* 상세 정보 */}
      {progress.details && progress.details.length > 0 && (
        <div className="p-4 bg-gray-800/50 rounded-xl border border-gray-700">
          <h4 className="text-sm font-medium text-gray-300 mb-2">상세 로그</h4>
          <div className="space-y-1 max-h-32 overflow-y-auto">
            {progress.details.map((detail, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2 text-xs"
              >
                <span className="text-emerald-400">✓</span>
                <span className="text-gray-400">{detail}</span>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* 취소 버튼 */}
      {onCancel && !isComplete && !isError && !isIdle && (
        <button
          onClick={onCancel}
          className="w-full py-2 text-sm text-gray-400 hover:text-white transition-colors"
        >
          생성 취소
        </button>
      )}

      {/* 에러 메시지 */}
      {isError && progress.error && (
        <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl">
          <p className="text-red-400 text-sm">{progress.error}</p>
        </div>
      )}
    </div>
  );
}

// 미니 프로그레스 (상단 바용)
export function MiniGenerationProgress({
  progress,
}: {
  progress: GenerationProgressType;
}) {
  const currentStage = stageInfo[progress.stage];
  const isComplete = progress.stage === 'complete';
  const isError = progress.stage === 'error';

  if (progress.stage === 'idle') return null;

  return (
    <div className="flex items-center gap-3 px-4 py-2 bg-gray-800/80 rounded-full">
      <motion.span
        animate={isComplete || isError ? {} : { rotate: 360 }}
        transition={{ duration: 2, repeat: isComplete || isError ? 0 : Infinity, ease: 'linear' }}
        className="text-lg"
      >
        {currentStage.icon}
      </motion.span>
      <span className="text-sm text-white font-medium">{currentStage.label}</span>
      <span className="text-sm text-gray-400">{Math.round(progress.progress)}%</span>
      <div className="w-24 h-1.5 bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          className={cn(
            'h-full',
            isError ? 'bg-red-500' : 'bg-emerald-500'
          )}
          initial={{ width: 0 }}
          animate={{ width: `${progress.progress}%` }}
        />
      </div>
    </div>
  );
}

export default GenerationProgress;
