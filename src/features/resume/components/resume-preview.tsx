'use client';

import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useShallow } from 'zustand/react/shallow';
import {
  useResumeStore,
  selectPersonalInfo,
  selectEducation,
  selectExperience,
  selectSkills,
  selectProjects,
  selectSelectedTemplate,
} from '../store/use-resume-store';
import { ModernTemplate } from './templates/modern-template';
import { MinimalTemplate } from './templates/minimal-template';
import { CreativeTemplate } from './templates/creative-template';

const templateVariants = {
  enter: { opacity: 0, scale: 0.98, y: 8 },
  center: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 0.98, y: -8 },
};

const TEMPLATE_MAP = {
  modern: ModernTemplate,
  minimal: MinimalTemplate,
  creative: CreativeTemplate,
};

export const ResumePreview = React.memo(function ResumePreview() {
  const personalInfo = useResumeStore(selectPersonalInfo);
  const education = useResumeStore(useShallow(selectEducation));
  const experience = useResumeStore(useShallow(selectExperience));
  const skills = useResumeStore(useShallow(selectSkills));
  const projects = useResumeStore(useShallow(selectProjects));
  const selectedTemplate = useResumeStore(selectSelectedTemplate);

  const hasContent =
    personalInfo.fullName ||
    education.length > 0 ||
    experience.length > 0 ||
    skills.length > 0 ||
    projects.length > 0;

  const TemplateComponent = TEMPLATE_MAP[selectedTemplate];

  if (!hasContent) {
    return (
      <div className="flex h-full items-center justify-center text-zinc-400">
        <p className="text-sm">Start filling out your information to see the preview</p>
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={selectedTemplate}
        variants={templateVariants}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{
          opacity: { duration: 0.25 },
          scale: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
          y: { duration: 0.25, ease: [0.4, 0, 0.2, 1] },
        }}
        className="preview-template-wrapper"
      >
        <TemplateComponent />
      </motion.div>
    </AnimatePresence>
  );
});

