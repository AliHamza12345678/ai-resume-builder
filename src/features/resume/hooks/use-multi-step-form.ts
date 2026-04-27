'use client';

import { useState, useCallback } from 'react';
import type { FormStep, ResumeFormData } from '../types/resume';

const STEPS: FormStep[] = [
  'personal-info',
  'education',
  'experience',
  'skills',
  'projects',
];

const STEP_LABELS: Record<FormStep, string> = {
  'personal-info': 'Personal Info',
  education: 'Education',
  experience: 'Experience',
  skills: 'Skills',
  projects: 'Projects',
};

const initialFormData: ResumeFormData = {
  personalInfo: {
    fullName: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    linkedIn: '',
    summary: '',
  },
  education: [],
  experience: [],
  skills: [],
  projects: [],
};

interface UseMultiStepFormReturn {
  currentStep: number;
  currentStepId: FormStep;
  totalSteps: number;
  stepLabel: string;
  isFirstStep: boolean;
  isLastStep: boolean;
  formData: ResumeFormData;
  goToStep: (step: number) => void;
  goNext: () => void;
  goBack: () => void;
  updateFormData: <K extends keyof ResumeFormData>(
    key: K,
    value: ResumeFormData[K]
  ) => void;
}

export function useMultiStepForm(): UseMultiStepFormReturn {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<ResumeFormData>(initialFormData);

  const currentStepId = STEPS[currentStep];
  const totalSteps = STEPS.length;
  const stepLabel = STEP_LABELS[currentStepId];
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === totalSteps - 1;

  const goToStep = useCallback((step: number) => {
    if (step >= 0 && step < totalSteps) {
      setCurrentStep(step);
    }
  }, [totalSteps]);

  const goNext = useCallback(() => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  }, [currentStep, totalSteps]);

  const goBack = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  }, [currentStep]);

  const updateFormData = useCallback(
    <K extends keyof ResumeFormData>(key: K, value: ResumeFormData[K]) => {
      setFormData((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  return {
    currentStep,
    currentStepId,
    totalSteps,
    stepLabel,
    isFirstStep,
    isLastStep,
    formData,
    goToStep,
    goNext,
    goBack,
    updateFormData,
  };
}

export { STEPS, STEP_LABELS };

