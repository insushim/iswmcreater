'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils/cn';

export interface Step {
  id: string;
  title: string;
  description?: string;
  icon?: React.ReactNode;
}

interface StepIndicatorProps {
  steps: Step[];
  currentStep: string;
  completedSteps?: string[];
  onStepClick?: (stepId: string) => void;
  orientation?: 'horizontal' | 'vertical';
}

export function StepIndicator({
  steps,
  currentStep,
  completedSteps = [],
  onStepClick,
  orientation = 'horizontal',
}: StepIndicatorProps) {
  const currentIndex = steps.findIndex((s) => s.id === currentStep);

  const isVertical = orientation === 'vertical';

  return (
    <div
      className={cn(
        'flex',
        isVertical ? 'flex-col space-y-4' : 'items-center justify-between'
      )}
    >
      {steps.map((step, index) => {
        const isCompleted = completedSteps.includes(step.id);
        const isCurrent = step.id === currentStep;
        const isPending = !isCompleted && !isCurrent;
        const canClick = onStepClick && (isCompleted || index <= currentIndex);

        return (
          <div
            key={step.id}
            className={cn(
              'flex items-center',
              isVertical ? 'flex-row' : 'flex-col',
              !isVertical && index < steps.length - 1 && 'flex-1'
            )}
          >
            {/* 스텝 원과 내용 */}
            <div
              className={cn(
                'flex items-center',
                isVertical ? 'flex-row gap-4' : 'flex-col gap-2'
              )}
            >
              {/* 스텝 원 */}
              <motion.button
                disabled={!canClick}
                onClick={() => canClick && onStepClick?.(step.id)}
                whileHover={canClick ? { scale: 1.1 } : undefined}
                whileTap={canClick ? { scale: 0.95 } : undefined}
                className={cn(
                  'relative flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300',
                  'border-2',
                  isCompleted && 'bg-emerald-600 border-emerald-500',
                  isCurrent && 'bg-emerald-600/20 border-emerald-500',
                  isPending && 'bg-gray-800 border-gray-600',
                  canClick && 'cursor-pointer',
                  !canClick && 'cursor-default'
                )}
              >
                {isCompleted ? (
                  <motion.svg
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-5 h-5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </motion.svg>
                ) : step.icon ? (
                  <span className={cn(
                    'text-lg',
                    isCurrent ? 'text-emerald-400' : 'text-gray-400'
                  )}>
                    {step.icon}
                  </span>
                ) : (
                  <span
                    className={cn(
                      'text-sm font-bold',
                      isCurrent ? 'text-emerald-400' : 'text-gray-400'
                    )}
                  >
                    {index + 1}
                  </span>
                )}

                {/* 현재 스텝 애니메이션 */}
                {isCurrent && (
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-emerald-400"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.5, 0, 0.5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                )}
              </motion.button>

              {/* 스텝 텍스트 */}
              <div className={cn(isVertical ? 'text-left' : 'text-center')}>
                <p
                  className={cn(
                    'text-sm font-medium transition-colors',
                    isCurrent && 'text-emerald-400',
                    isCompleted && 'text-white',
                    isPending && 'text-gray-500'
                  )}
                >
                  {step.title}
                </p>
                {step.description && (
                  <p
                    className={cn(
                      'text-xs mt-0.5 transition-colors',
                      isCurrent ? 'text-gray-400' : 'text-gray-600'
                    )}
                  >
                    {step.description}
                  </p>
                )}
              </div>
            </div>

            {/* 연결선 */}
            {!isVertical && index < steps.length - 1 && (
              <div className="flex-1 h-0.5 mx-4 bg-gray-700 relative overflow-hidden">
                <motion.div
                  className="absolute inset-y-0 left-0 bg-emerald-500"
                  initial={{ width: '0%' }}
                  animate={{
                    width: isCompleted || index < currentIndex ? '100%' : '0%',
                  }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                />
              </div>
            )}

            {isVertical && index < steps.length - 1 && (
              <div className="absolute left-5 top-10 w-0.5 h-8 bg-gray-700 ml-[-1px]">
                <motion.div
                  className="absolute inset-x-0 top-0 bg-emerald-500"
                  initial={{ height: '0%' }}
                  animate={{
                    height: isCompleted || index < currentIndex ? '100%' : '0%',
                  }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// 미니 스텝 인디케이터 (상단 바용)
export function MiniStepIndicator({
  steps,
  currentStep,
  completedSteps = [],
}: Omit<StepIndicatorProps, 'onStepClick' | 'orientation'>) {
  const currentIndex = steps.findIndex((s) => s.id === currentStep);
  const progress = ((completedSteps.length) / steps.length) * 100;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-400">
          단계 {currentIndex + 1} / {steps.length}
        </span>
        <span className="text-emerald-400 font-medium">
          {steps[currentIndex]?.title}
        </span>
      </div>
      <div className="h-1 bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </div>
  );
}

export default StepIndicator;
