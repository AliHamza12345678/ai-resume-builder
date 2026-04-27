'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
  success?: boolean;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, success, ...props }, ref) => {
    const [isFocused, setIsFocused] = React.useState(false);

    return (
      <motion.div
        animate={{
          boxShadow: isFocused
            ? error
              ? '0 0 0 3px rgba(239, 68, 68, 0.15)'
              : success
                ? '0 0 0 3px rgba(16, 185, 129, 0.15)'
                : '0 0 0 3px rgba(24, 24, 27, 0.08), 0 4px 12px rgba(0, 0, 0, 0.05)'
            : '0 1px 3px rgba(0, 0, 0, 0.05)',
        }}
        transition={{ duration: 0.2 }}
        className="rounded-2xl"
      >
        <textarea
          className={cn(
            'flex min-h-[120px] w-full rounded-2xl border-2 bg-white px-4 py-3 text-sm text-zinc-900 transition-colors duration-200',
            'placeholder:text-zinc-400',
            'focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',
            'resize-y',
            error
              ? 'border-red-400 focus:border-red-500'
              : success
                ? 'border-emerald-400 focus:border-emerald-500'
                : isFocused
                  ? 'border-zinc-900'
                  : 'border-zinc-200 hover:border-zinc-300',
            className
          )}
          ref={ref}
          onFocus={(e) => {
            setIsFocused(true);
            props.onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            props.onBlur?.(e);
          }}
          {...props}
        />
      </motion.div>
    );
  }
);
Textarea.displayName = 'Textarea';

export { Textarea };
