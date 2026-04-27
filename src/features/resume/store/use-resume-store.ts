'use client';

import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import type { ResumeFormData, PersonalInfo, Education, Experience, Project, FormStep, ResumeTemplate } from '../types/resume';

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

interface ResumeState {
  currentStep: number;
  formData: ResumeFormData;
  selectedTemplate: ResumeTemplate;
  setCurrentStep: (step: number) => void;
  goNext: () => void;
  goBack: () => void;
  setPersonalInfo: (data: PersonalInfo) => void;
  setEducation: (data: Education[]) => void;
  setExperience: (data: Experience[]) => void;
  setSkills: (data: string[]) => void;
  setProjects: (data: Project[]) => void;
  setSelectedTemplate: (template: ResumeTemplate) => void;
  updateFormField: <K extends keyof ResumeFormData>(key: K, value: ResumeFormData[K]) => void;
  resetForm: () => void;
}

export const useResumeStore = create<ResumeState>()(
  devtools(
    (set, get) => ({
      currentStep: 0,
      formData: initialFormData,
      selectedTemplate: 'modern' as ResumeTemplate,

      setCurrentStep: (step) => {
        const totalSteps = STEPS.length;
        if (step >= 0 && step < totalSteps) {
          set({ currentStep: step }, false, 'setCurrentStep');
        }
      },

      goNext: () => {
        const { currentStep } = get();
        const totalSteps = STEPS.length;
        if (currentStep < totalSteps - 1) {
          set({ currentStep: currentStep + 1 }, false, 'goNext');
        }
      },

      goBack: () => {
        const { currentStep } = get();
        if (currentStep > 0) {
          set({ currentStep: currentStep - 1 }, false, 'goBack');
        }
      },

      setPersonalInfo: (data) =>
        set(
          (state) => ({
            formData: { ...state.formData, personalInfo: data },
          }),
          false,
          'setPersonalInfo'
        ),

      setEducation: (data) =>
        set(
          (state) => ({
            formData: { ...state.formData, education: data },
          }),
          false,
          'setEducation'
        ),

      setExperience: (data) =>
        set(
          (state) => ({
            formData: { ...state.formData, experience: data },
          }),
          false,
          'setExperience'
        ),

      setSkills: (data) =>
        set(
          (state) => ({
            formData: { ...state.formData, skills: data },
          }),
          false,
          'setSkills'
        ),

      setProjects: (data) =>
        set(
          (state) => ({
            formData: { ...state.formData, projects: data },
          }),
          false,
          'setProjects'
        ),

      setSelectedTemplate: (template) =>
        set(
          { selectedTemplate: template },
          false,
          'setSelectedTemplate'
        ),

      updateFormField: (key, value) =>
        set(
          (state) => ({
            formData: { ...state.formData, [key]: value },
          }),
          false,
          `updateFormField/${key}`
        ),

      resetForm: () =>
        set(
          { currentStep: 0, formData: initialFormData },
          false,
          'resetForm'
        ),
    }),
    { name: 'ResumeStore' }
  )
);

// ── Optimized selectors ──
// Each selector only subscribes to its slice of state
// Use shallow() for arrays/objects to prevent re-renders on reference changes

export const selectCurrentStep = (state: ResumeState) => state.currentStep;
export const selectCurrentStepId = (state: ResumeState) => STEPS[state.currentStep];
export const selectTotalSteps = () => STEPS.length;
export const selectStepLabel = (state: ResumeState) => STEP_LABELS[STEPS[state.currentStep]];
export const selectIsFirstStep = (state: ResumeState) => state.currentStep === 0;
export const selectIsLastStep = (state: ResumeState) => state.currentStep === STEPS.length - 1;

// Data selectors
export const selectPersonalInfo = (state: ResumeState) => state.formData.personalInfo;
export const selectEducation = (state: ResumeState) => state.formData.education;
export const selectExperience = (state: ResumeState) => state.formData.experience;
export const selectSkills = (state: ResumeState) => state.formData.skills;
export const selectProjects = (state: ResumeState) => state.formData.projects;
export const selectFormData = (state: ResumeState) => state.formData;

// Action selectors (stable references, no re-renders)
export const selectSetCurrentStep = (state: ResumeState) => state.setCurrentStep;
export const selectGoNext = (state: ResumeState) => state.goNext;
export const selectGoBack = (state: ResumeState) => state.goBack;
export const selectSetPersonalInfo = (state: ResumeState) => state.setPersonalInfo;
export const selectSetEducation = (state: ResumeState) => state.setEducation;
export const selectSetExperience = (state: ResumeState) => state.setExperience;
export const selectSetSkills = (state: ResumeState) => state.setSkills;
export const selectSetProjects = (state: ResumeState) => state.setProjects;
export const selectUpdateFormField = (state: ResumeState) => state.updateFormField;

// Template selectors
export const selectSelectedTemplate = (state: ResumeState) => state.selectedTemplate;
export const selectSetSelectedTemplate = (state: ResumeState) => state.setSelectedTemplate;
