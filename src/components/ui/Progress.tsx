'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils/cn';

interface ProgressProps {
  value: number;
  max?: number;
  showLabel?: boolean;
  label?: string;
  variant?: 'default' | 'gradient' | 'minecraft' | 'success' | 'error';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  animated?: boolean;
}

const variantStyles = {
  default: 'bg-emerald-500',
  gradient: 'bg-gradient-to-r from-emerald-500 to-cyan-500',
  minecraft: 'bg-[#5a8f3c]',
  success: 'bg-emerald-500',
  error: 'bg-red-500',
};

const sizeStyles = {
  sm: 'h-1',
  md: 'h-2',
  lg: 'h-4',
};

const backgroundStyles = {
  default: 'bg-gray-700',
  gradient: 'bg-gray-700',
  minecraft: 'bg-[#373737] border-2 border-[#1d1d1d]',
  success: 'bg-gray-700',
  error: 'bg-gray-700',
};

export const Progress: React.FC<ProgressProps> = ({
  value,
  max = 100,
  showLabel = false,
  label,
  variant = 'default',
  size = 'md',
  className,
  animated = false,
}) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  return (
    <div className={cn('w-full', className)}>
      {(showLabel || label) && (
        <div className="flex justify-between items-center mb-2">
          {label && (
            <span className="text-sm text-gray-300">{label}</span>
          )}
          {showLabel && (
            <span className="text-sm text-gray-400">{Math.round(percentage)}%</span>
          )}
        </div>
      )}
      <div
        className={cn(
          'w-full rounded-full overflow-hidden',
          backgroundStyles[variant],
          sizeStyles[size]
        )}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className={cn(
            'h-full rounded-full',
            variantStyles[variant],
            size === 'lg' && 'flex items-center justify-center'
          )}
        >
          {size === 'lg' && percentage > 10 && (
            <span className="text-xs font-bold text-white">
              {Math.round(percentage)}%
            </span>
          )}
        </motion.div>
      </div>
    </div>
  );
};

interface StepProgressProps {
  currentStep: number;
  totalSteps: number;
  labels?: string[];
  className?: string;
}

export const StepProgress: React.FC<StepProgressProps> = ({
  currentStep,
  totalSteps,
  labels,
  className,
}) => {
  return (
    <div className={cn('w-full', className)}>
      <div className="flex items-center justify-between">
        {Array.from({ length: totalSteps }).map((_, index) => (
          <React.Fragment key={index}>
            <div className="flex flex-col items-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className={cn(
                  'w-10 h-10 rounded-full flex items-center justify-center font-bold',
                  'transition-colors duration-300',
                  index < currentStep
                    ? 'bg-emerald-500 text-white'
                    : index === currentStep
                    ? 'bg-emerald-500/20 text-emerald-400 ring-2 ring-emerald-500'
                    : 'bg-gray-700 text-gray-400'
                )}
              >
                {index < currentStep ? (
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                ) : (
                  index + 1
                )}
              </motion.div>
              {labels && labels[index] && (
                <span
                  className={cn(
                    'text-xs mt-2 text-center max-w-[80px]',
                    index <= currentStep ? 'text-gray-300' : 'text-gray-500'
                  )}
                >
                  {labels[index]}
                </span>
              )}
            </div>
            {index < totalSteps - 1 && (
              <div
                className={cn(
                  'flex-1 h-0.5 mx-2',
                  index < currentStep ? 'bg-emerald-500' : 'bg-gray-700'
                )}
              />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
