'use client';

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils/cn';

interface CardProps extends Omit<HTMLMotionProps<'div'>, 'ref'> {
  variant?: 'default' | 'glass' | 'minecraft' | 'gradient';
  interactive?: boolean;
  selected?: boolean;
}

const variantStyles = {
  default: 'bg-gray-800/80 border border-gray-700',
  glass: 'bg-gray-800/40 backdrop-blur-lg border border-gray-700/50',
  minecraft: 'bg-[#c6c6c6] border-4 border-t-white border-l-white border-b-[#555555] border-r-[#555555]',
  gradient: 'bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700',
};

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ variant = 'default', interactive = false, selected = false, className, children, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        whileHover={interactive ? { scale: 1.02, y: -4 } : undefined}
        whileTap={interactive ? { scale: 0.98 } : undefined}
        className={cn(
          'rounded-xl p-4 transition-all duration-200',
          variantStyles[variant],
          interactive && 'cursor-pointer hover:shadow-xl hover:shadow-emerald-500/10',
          selected && 'ring-2 ring-emerald-500 ring-offset-2 ring-offset-gray-900',
          className
        )}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

Card.displayName = 'Card';

export const CardHeader: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className,
  children,
  ...props
}) => (
  <div className={cn('mb-4', className)} {...props}>
    {children}
  </div>
);

export const CardTitle: React.FC<React.HTMLAttributes<HTMLHeadingElement>> = ({
  className,
  children,
  ...props
}) => (
  <h3
    className={cn('text-xl font-bold text-white', className)}
    {...props}
  >
    {children}
  </h3>
);

export const CardDescription: React.FC<React.HTMLAttributes<HTMLParagraphElement>> = ({
  className,
  children,
  ...props
}) => (
  <p className={cn('text-sm text-gray-400 mt-1', className)} {...props}>
    {children}
  </p>
);

export const CardContent: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className,
  children,
  ...props
}) => (
  <div className={cn('', className)} {...props}>
    {children}
  </div>
);

export const CardFooter: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className,
  children,
  ...props
}) => (
  <div
    className={cn('mt-4 pt-4 border-t border-gray-700 flex items-center gap-2', className)}
    {...props}
  >
    {children}
  </div>
);
