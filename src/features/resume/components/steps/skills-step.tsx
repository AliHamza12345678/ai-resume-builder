'use client';

import React, { useState, KeyboardEvent } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { motion, AnimatePresence } from 'framer-motion';
import { Input, Button } from '@/components/ui';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui';
import { X, Sparkles, Wand2 } from 'lucide-react';
import {
  useResumeStore,
  selectSkills,
  selectSetSkills,
} from '../../store/use-resume-store';

const SUGGESTED_SKILLS = [
  'React',
  'TypeScript',
  'Node.js',
  'Python',
  'AWS',
  'Docker',
  'PostgreSQL',
  'GraphQL',
  'Next.js',
  'Tailwind CSS',
  'Git',
  'CI/CD',
  'Agile',
  'Leadership',
  'Problem Solving',
  'Communication',
];

export const SkillsStep = React.memo(function SkillsStep() {
  const skills = useResumeStore(useShallow(selectSkills));
  const setSkills = useResumeStore(selectSetSkills);
  const [inputValue, setInputValue] = useState('');

  const addSkill = (skill: string) => {
    const trimmed = skill.trim();
    if (trimmed && !skills.includes(trimmed)) {
      setSkills([...skills, trimmed]);
    }
    setInputValue('');
  };

  const removeSkill = (skill: string) => {
    setSkills(skills.filter((s) => s !== skill));
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addSkill(inputValue);
    }
    if (e.key === 'Backspace' && !inputValue && skills.length > 0) {
      setSkills(skills.slice(0, -1));
    }
  };

  const addSuggested = (skill: string) => {
    if (!skills.includes(skill)) {
      setSkills([...skills, skill]);
    }
  };

  return (
    <div className="space-y-6">
      {/* AI Suggestion Banner */}
      {!skills.length && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 dark:border-zinc-700 dark:bg-zinc-900"
        >
          <Wand2 className="h-5 w-5 text-zinc-500" />
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Add your skills or click suggestions below. We&apos;ll help optimize them for ATS.
          </p>
        </motion.div>
      )}

      {/* Skills Input */}
      <Card>
        <CardHeader>
          <CardTitle>Your Skills</CardTitle>
          <CardDescription>
            Add technical and soft skills relevant to your target role.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="min-h-[120px] rounded-2xl border-2 border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-950">
            <div className="flex flex-wrap gap-2">
              <AnimatePresence mode="popLayout">
                {skills.map((skill) => (
                  <motion.span
                    key={skill}
                    layout
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    className="inline-flex items-center gap-1 rounded-xl bg-zinc-900 px-3 py-1.5 text-sm text-white dark:bg-zinc-100 dark:text-zinc-900"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => removeSkill(skill)}
                      className="ml-1 rounded-full p-0.5 hover:bg-white/20 dark:hover:bg-black/20"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </motion.span>
                ))}
              </AnimatePresence>
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={skills.length === 0 ? 'Type a skill and press Enter...' : 'Add more...'}
                className="min-w-[200px] flex-1 border-0 bg-transparent shadow-none focus-visible:ring-0"
              />
            </div>
          </div>

          {skills.length === 0 && (
            <p className="text-center text-sm text-zinc-400">
              No skills added yet. Type above and press Enter to add skills.
            </p>
          )}
        </CardContent>
      </Card>

      {/* Suggested Skills */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-zinc-500" />
            <CardTitle>Suggested Skills</CardTitle>
          </div>
          <CardDescription>Click to quickly add popular skills.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {SUGGESTED_SKILLS.map((skill) => {
              const isAdded = skills.includes(skill);
              return (
                <motion.button
                  key={skill}
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => addSuggested(skill)}
                  disabled={isAdded}
                  className={`rounded-xl border-2 px-3 py-1.5 text-sm font-medium transition-colors ${
                    isAdded
                      ? 'border-zinc-200 bg-zinc-100 text-zinc-400 dark:border-zinc-700 dark:bg-zinc-800'
                      : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-900 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-500'
                  }`}
                >
                  {isAdded ? `${skill} ✓` : `+ ${skill}`}
                </motion.button>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
});

