'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Check, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

interface FormFieldProps {
  label: string;
  required?: boolean;
  error?: string;
  isDirty?: boolean;
  isValid?: boolean;
  children: ReactNode;
  hint?: string;
}

export function FormField({
  label,
  required,
  error,
  isDirty,
  isValid,
  children,
  hint,
}: FormFieldProps) {
  const showError = error && isDirty;
  const showSuccess = isDirty && isValid && !error;

  return (
    <div className="space-y-1.5">
      <label className="flex items-center gap-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
        {label}
        {required && <span className="text-red-500">*</span>}
      </label>
      
      <div className="relative">
        {children}
        
        {/* Success icon */}
        <AnimatePresence>
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-500"
            >
              <Check className="h-4 w-4" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Error message */}
      <AnimatePresence mode="wait">
        {showError ? (
          <motion.div
            key="error"
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -4, height: 0 }}
            className="flex items-center gap-1.5 text-xs text-red-500"
          >
            <AlertCircle className="h-3 w-3 shrink-0" />
            {error}
          </motion.div>
        ) : hint ? (
          <p className="text-xs text-zinc-400">{hint}</p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function getFieldClasses(error?: string, isDirty?: boolean, isValid?: boolean): string {
  return cn(
    'transition-colors duration-200',
    error && isDirty && 'border-red-400 focus:border-red-500 focus:ring-red-200 dark:border-red-500/50 dark:focus:ring-red-900',
    isDirty && isValid && !error && 'border-emerald-400 focus:border-emerald-500 focus:ring-emerald-200 dark:border-emerald-500/50 dark:focus:ring-emerald-900 pr-10'
  );
}
