export type ResumeTemplate = 'modern' | 'minimal' | 'creative';

export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  linkedIn: string;
  summary: string;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
  gpa: string;
  description: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string;
  link: string;
}

export interface ResumeFormData {
  personalInfo: PersonalInfo;
  education: Education[];
  experience: Experience[];
  skills: string[];
  projects: Project[];
}

export type FormStep =
  | 'personal-info'
  | 'education'
  | 'experience'
  | 'skills'
  | 'projects';

export interface ResumeSection {
  id: string;
  title: string;
  content: string;
}

export interface ResumeData {
  id: string;
  title: string;
  sections: ResumeSection[];
  createdAt: Date;
  updatedAt: Date;
}

