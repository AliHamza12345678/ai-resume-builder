'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import type { FormStep } from '../types/resume';
import { STEPS, STEP_LABELS } from '../hooks/use-multi-step-form';

interface StepperProps {
  currentStep: number;
  onStepClick?: (step: number) => void;
}

export function Stepper({ currentStep, onStepClick }: StepperProps) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between">
        {STEPS.map((step, index) => {
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;
          const isUpcoming = index > currentStep;

          return (
            <div key={step} className="flex flex-1 items-center">
              {/* Step circle + label */}
              <div className="flex flex-col items-center">
                <motion.button
                  type="button"
                  onClick={() => onStepClick?.(index)}
                  disabled={isUpcoming}
                  className={cn(
                    'relative flex h-10 w-10 items-center justify-center rounded-full border-2 text-sm font-semibold transition-colors duration-300',
                    isCompleted &&
                      'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900',
                    isCurrent &&
                      'border-zinc-900 bg-white text-zinc-900 dark:border-zinc-100 dark:bg-zinc-950 dark:text-zinc-100',
                    isUpcoming &&
                      'border-zinc-200 bg-white text-zinc-400 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-600'
                  )}
                  whileHover={!isUpcoming ? { scale: 1.1 } : undefined}
                  whileTap={!isUpcoming ? { scale: 0.95 } : undefined}
                >
                  {isCompleted ? (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    >
                      <Check className="h-5 w-5" />
                    </motion.div>
                  ) : (
                    <span>{index + 1}</span>
                  )}

                  {/* Pulse animation for current step */}
                  {isCurrent && (
                    <motion.span
                      className="absolute inset-0 rounded-full border-2 border-zinc-900 dark:border-zinc-100"
                      animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  )}
                </motion.button>

                <span
                  className={cn(
                    'mt-2 text-xs font-medium transition-colors duration-300',
                    isCompleted && 'text-zinc-900 dark:text-zinc-100',
                    isCurrent && 'text-zinc-900 dark:text-zinc-100',
                    isUpcoming && 'text-zinc-400 dark:text-zinc-600'
                  )}
                >
                  {STEP_LABELS[step as FormStep]}
                </span>
              </div>

              {/* Connector line */}
              {index < STEPS.length - 1 && (
                <div className="relative mx-2 h-0.5 flex-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-700">
                  <motion.div
                    className="absolute inset-y-0 left-0 bg-zinc-900 dark:bg-zinc-100"
                    initial={{ width: '0%' }}
                    animate={{
                      width: isCompleted ? '100%' : isCurrent ? '50%' : '0%',
                    }}
                    transition={{ duration: 0.5, ease: 'easeInOut' }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

