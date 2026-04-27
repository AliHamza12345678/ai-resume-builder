'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Minimize2, Sparkles } from 'lucide-react';
import {
  useResumeStore,
  selectSelectedTemplate,
  selectSetSelectedTemplate,
} from '../store/use-resume-store';
import type { ResumeTemplate } from '../types/resume';

const TEMPLATES: { id: ResumeTemplate; label: string; icon: React.ElementType }[] = [
  { id: 'modern', label: 'Modern', icon: Layout },
  { id: 'minimal', label: 'Minimal', icon: Minimize2 },
  { id: 'creative', label: 'Creative', icon: Sparkles },
];

export const TemplateSwitcher = React.memo(function TemplateSwitcher() {
  const selectedTemplate = useResumeStore(selectSelectedTemplate);
  const setSelectedTemplate = useResumeStore(selectSetSelectedTemplate);

  return (
    <div className="mb-3">
      <p className="mb-2 text-xs font-medium text-zinc-500">Choose Template</p>
      <div className="flex gap-2">
        {TEMPLATES.map((template) => {
          const isActive = selectedTemplate === template.id;
          const Icon = template.icon;

          return (
            <motion.button
              key={template.id}
              onClick={() => setSelectedTemplate(template.id)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={`
                relative flex flex-1 flex-col items-center gap-1.5 rounded-lg border p-2.5 transition-colors
                ${
                  isActive
                    ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                    : 'border-zinc-200 bg-white text-zinc-500 hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:bg-zinc-800'
                }
              `}
            >
              <Icon className="h-4 w-4" />
              <span className="text-[10px] font-medium">{template.label}</span>
              {isActive && (
                <motion.div
                  layoutId="active-template-indicator"
                  className="absolute inset-0 rounded-lg ring-2 ring-zinc-900 ring-offset-2 dark:ring-zinc-100 dark:ring-offset-zinc-950"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
});

