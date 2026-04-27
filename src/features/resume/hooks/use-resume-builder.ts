'use client';

import { useState, useCallback } from 'react';
import type { ResumeData, ResumeSection } from '../types/resume';

interface UseResumeBuilderReturn {
  resume: ResumeData | null;
  isLoading: boolean;
  createResume: (title: string) => void;
  addSection: (section: Omit<ResumeSection, 'id'>) => void;
  removeSection: (sectionId: string) => void;
}

export function useResumeBuilder(): UseResumeBuilderReturn {
  const [resume, setResume] = useState<ResumeData | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const createResume = useCallback((title: string) => {
    setIsLoading(true);

    const newResume: ResumeData = {
      id: crypto.randomUUID(),
      title,
      sections: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setResume(newResume);
    setIsLoading(false);
  }, []);

  const addSection = useCallback((section: Omit<ResumeSection, 'id'>) => {
    setResume((prev) => {
      if (!prev) return null;

      const newSection: ResumeSection = {
        ...section,
        id: crypto.randomUUID(),
      };

      return {
        ...prev,
        sections: [...prev.sections, newSection],
        updatedAt: new Date(),
      };
    });
  }, []);

  const removeSection = useCallback((sectionId: string) => {
    setResume((prev) => {
      if (!prev) return null;

      return {
        ...prev,
        sections: prev.sections.filter((s) => s.id !== sectionId),
        updatedAt: new Date(),
      };
    });
  }, []);

  return {
    resume,
    isLoading,
    createResume,
    addSection,
    removeSection,
  };
}
