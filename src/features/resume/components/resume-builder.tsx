'use client';

import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Container } from '@/components/shared';
import { Button } from '@/components/ui';
import { Stepper } from './stepper';
import { PersonalInfoStep } from './steps/personal-info-step';
import { EducationStep } from './steps/education-step';
import { ExperienceStep } from './steps/experience-step';
import { SkillsStep } from './steps/skills-step';
import { ProjectsStep } from './steps/projects-step';
import { ResumePreview } from './resume-preview';
import { TemplateSwitcher } from './template-switcher';
import {
  useResumeStore,
  selectCurrentStep,
  selectCurrentStepId,
  selectTotalSteps,
  selectStepLabel,
  selectIsFirstStep,
  selectIsLastStep,
  selectGoNext,
  selectGoBack,
  selectSetCurrentStep,
} from '../store/use-resume-store';
import { ChevronLeft, ChevronRight, Check, Eye } from 'lucide-react';

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 300 : -300,
    opacity: 0,
  }),
};

// ── Memoized Step Components ──
// Each step only re-renders when its own data changes in the store
const MemoizedPersonalInfoStep = React.memo(PersonalInfoStep);
const MemoizedEducationStep = React.memo(EducationStep);
const MemoizedExperienceStep = React.memo(ExperienceStep);
const MemoizedSkillsStep = React.memo(SkillsStep);
const MemoizedProjectsStep = React.memo(ProjectsStep);

export function ResumeBuilder() {
  // ── Step Navigation (primitive values → no unnecessary re-renders) ──
  const currentStep = useResumeStore(selectCurrentStep);
  const currentStepId = useResumeStore(selectCurrentStepId);
  const totalSteps = selectTotalSteps();
  const stepLabel = useResumeStore(selectStepLabel);
  const isFirstStep = useResumeStore(selectIsFirstStep);
  const isLastStep = useResumeStore(selectIsLastStep);

  // ── Actions (stable references from Zustand) ──
  const goNext = useResumeStore(selectGoNext);
  const goBack = useResumeStore(selectGoBack);
  const goToStep = useResumeStore(selectSetCurrentStep);

  const [direction, setDirection] = React.useState(0);

  const handleNext = () => {
    setDirection(1);
    goNext();
  };

  const handleBack = () => {
    setDirection(-1);
    goBack();
  };

  const handleStepClick = (step: number) => {
    setDirection(step > currentStep ? 1 : -1);
    goToStep(step);
  };

  const renderStep = () => {
    switch (currentStepId) {
      case 'personal-info':
        return <MemoizedPersonalInfoStep />;
      case 'education':
        return <MemoizedEducationStep />;
      case 'experience':
        return <MemoizedExperienceStep />;
      case 'skills':
        return <MemoizedSkillsStep />;
      case 'projects':
        return <MemoizedProjectsStep />;
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-1 flex-col">
      {/* Header Section */}
      <div className="border-b border-zinc-200 bg-white/80 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/80">
        <Container className="py-6">
          <div className="mb-6">
            <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
              Build Your Resume
            </h1>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              Step {currentStep + 1} of {totalSteps}: {stepLabel}
            </p>
          </div>
          <Stepper currentStep={currentStep} onStepClick={handleStepClick} />
        </Container>
      </div>

      {/* Main Content: Form + Preview */}
      <div className="flex-1 overflow-y-auto">
        <Container className="py-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
            {/* Form Column */}
            <div className="flex-1 lg:max-w-xl xl:max-w-2xl">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentStepId}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: 'spring', stiffness: 300, damping: 30 },
                    opacity: { duration: 0.2 },
                  }}
                >
                  {renderStep()}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Preview Column - Sticky on Desktop */}
            <div className="hidden lg:block lg:flex-1">
              <div className="preview-wrapper">
                <TemplateSwitcher />
                <div className="mb-3 flex items-center gap-2 text-sm font-medium text-zinc-500">
                  <Eye className="h-4 w-4" />
                  Live Preview
                </div>
                <div className="preview-container rounded-lg bg-zinc-100 p-4 dark:bg-zinc-900">
                  <ResumePreview />
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Preview */}
          <div className="mt-8 lg:hidden">
            <TemplateSwitcher />
            <div className="mb-3 flex items-center gap-2 text-sm font-medium text-zinc-500">
              <Eye className="h-4 w-4" />
              Live Preview
            </div>
            <div className="preview-container">
              <ResumePreview />
            </div>
          </div>
        </Container>
      </div>

      {/* Sticky Navigation */}
      <div className="sticky bottom-0 z-40 border-t border-zinc-200 bg-white/90 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/90">
        <Container className="flex items-center justify-between py-4">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={isFirstStep}
            className="min-w-[120px]"
          >
            <ChevronLeft className="mr-2 h-4 w-4" />
            Back
          </Button>

          <div className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
            <span className="hidden sm:inline">
              {Math.round(((currentStep + 1) / totalSteps) * 100)}% complete
            </span>
          </div>

          {isLastStep ? (
            <Button
              variant="primary"
              onClick={() => alert('Resume generated! (Demo)')}
              className="min-w-[140px]"
            >
              <Check className="mr-2 h-4 w-4" />
              Finish
            </Button>
          ) : (
            <Button variant="primary" onClick={handleNext} className="min-w-[120px]">
              Next
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          )}
        </Container>
      </div>
    </div>
  );
}
