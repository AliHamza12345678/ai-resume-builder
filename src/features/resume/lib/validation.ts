import { z } from 'zod';

export const personalInfoSchema = z.object({
  fullName: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be less than 100 characters')
    .regex(/^[a-zA-Z\s'-]+$/, 'Name can only contain letters, spaces, hyphens, and apostrophes'),
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  phone: z
    .string()
    .regex(
      /^(\+?[\d\s\-\(\)]{10,})?$/,
      'Please enter a valid phone number'
    )
    .optional()
    .or(z.literal('')),
  location: z
    .string()
    .max(100, 'Location must be less than 100 characters')
    .optional()
    .or(z.literal('')),
  website: z
    .string()
    .url('Please enter a valid URL')
    .optional()
    .or(z.literal('')),
  linkedIn: z
    .string()
    .max(200, 'LinkedIn URL must be less than 200 characters')
    .optional()
    .or(z.literal('')),
  summary: z
    .string()
    .max(2000, 'Summary must be less than 2000 characters')
    .optional()
    .or(z.literal('')),
});

export const educationSchema = z.object({
  id: z.string(),
  school: z
    .string()
    .min(2, 'School name is required')
    .max(200, 'School name must be less than 200 characters'),
  degree: z
    .string()
    .min(2, 'Degree is required')
    .max(200, 'Degree must be less than 200 characters'),
  fieldOfStudy: z
    .string()
    .max(200, 'Field of study must be less than 200 characters')
    .optional()
    .or(z.literal('')),
  startDate: z.string().optional().or(z.literal('')),
  endDate: z.string().optional().or(z.literal('')),
  gpa: z
    .string()
    .regex(/^([0-4](\.\d{1,2})?)?$/, 'GPA must be between 0.00 and 4.00')
    .optional()
    .or(z.literal('')),
  description: z
    .string()
    .max(1000, 'Description must be less than 1000 characters')
    .optional()
    .or(z.literal('')),
});

export const experienceSchema = z.object({
  id: z.string(),
  company: z
    .string()
    .min(2, 'Company name is required')
    .max(200, 'Company name must be less than 200 characters'),
  position: z
    .string()
    .min(2, 'Position is required')
    .max(200, 'Position must be less than 200 characters'),
  location: z
    .string()
    .max(200, 'Location must be less than 200 characters')
    .optional()
    .or(z.literal('')),
  startDate: z.string().optional().or(z.literal('')),
  endDate: z.string().optional().or(z.literal('')),
  current: z.boolean().default(false),
  description: z
    .string()
    .max(2000, 'Description must be less than 2000 characters')
    .optional()
    .or(z.literal('')),
});

export const projectSchema = z.object({
  id: z.string(),
  name: z
    .string()
    .min(2, 'Project name is required')
    .max(200, 'Project name must be less than 200 characters'),
  description: z
    .string()
    .max(2000, 'Description must be less than 2000 characters')
    .optional()
    .or(z.literal('')),
  technologies: z
    .string()
    .max(500, 'Technologies must be less than 500 characters')
    .optional()
    .or(z.literal('')),
  link: z
    .string()
    .url('Please enter a valid URL')
    .optional()
    .or(z.literal('')),
});

export const resumeFormSchema = z.object({
  personalInfo: personalInfoSchema,
  education: z.array(educationSchema).min(0),
  experience: z.array(experienceSchema).min(0),
  skills: z.array(z.string().min(1)).min(0),
  projects: z.array(projectSchema).min(0),
});

export type PersonalInfoFormData = z.infer<typeof personalInfoSchema>;
export type EducationFormData = z.infer<typeof educationSchema>;
export type ExperienceFormData = z.infer<typeof experienceSchema>;
export type ProjectFormData = z.infer<typeof projectSchema>;
export type ResumeFormSchema = z.infer<typeof resumeFormSchema>;
