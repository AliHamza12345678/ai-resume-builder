'use client';

import React from 'react';
import { useShallow } from 'zustand/react/shallow';
import { Mail, Phone, MapPin, Globe, ExternalLink } from 'lucide-react';
import {
  useResumeStore,
  selectPersonalInfo,
  selectEducation,
  selectExperience,
  selectSkills,
  selectProjects,
} from '../../store/use-resume-store';

const HeaderSection = React.memo(function HeaderSection() {
  const personalInfo = useResumeStore(selectPersonalInfo);
  if (!personalInfo.fullName) return null;

  return (
    <header className="mb-6 border-b-2 border-zinc-800 pb-4">
      <h1 className="font-serif text-3xl font-bold tracking-tight text-zinc-900">
        {personalInfo.fullName}
      </h1>
      {personalInfo.summary && (
        <p className="mt-2 text-sm leading-relaxed text-zinc-600">{personalInfo.summary}</p>
      )}
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-500">
        {personalInfo.email && (
          <span className="flex items-center gap-1">
            <Mail className="h-3 w-3" />
            {personalInfo.email}
          </span>
        )}
        {personalInfo.phone && (
          <span className="flex items-center gap-1">
            <Phone className="h-3 w-3" />
            {personalInfo.phone}
          </span>
        )}
        {personalInfo.location && (
          <span className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            {personalInfo.location}
          </span>
        )}
        {personalInfo.website && (
          <span className="flex items-center gap-1">
            <Globe className="h-3 w-3" />
            {personalInfo.website}
          </span>
        )}
        {personalInfo.linkedIn && (
          <span className="flex items-center gap-1">
            <ExternalLink className="h-3 w-3" />
            {personalInfo.linkedIn}
          </span>
        )}
      </div>
    </header>
  );
});

const ExperienceSection = React.memo(function ExperienceSection() {
  const experience = useResumeStore(useShallow(selectExperience));
  if (experience.length === 0) return null;

  return (
    <section className="mb-5">
      <h2 className="mb-3 font-serif text-sm font-bold uppercase tracking-wider text-zinc-900">
        Experience
      </h2>
      <div className="space-y-4">
        {experience.map((exp) => (
          <div key={exp.id}>
            <div className="flex items-baseline justify-between">
              <h3 className="font-semibold text-zinc-900">{exp.position}</h3>
              <span className="text-xs text-zinc-500">
                {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
              </span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-zinc-600">{exp.company}</span>
              {exp.location && <span className="text-xs text-zinc-500">{exp.location}</span>}
            </div>
            {exp.description && (
              <p className="mt-1 text-xs leading-relaxed text-zinc-600">{exp.description}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
});

const EducationSection = React.memo(function EducationSection() {
  const education = useResumeStore(useShallow(selectEducation));
  if (education.length === 0) return null;

  return (
    <section className="mb-5">
      <h2 className="mb-3 font-serif text-sm font-bold uppercase tracking-wider text-zinc-900">
        Education
      </h2>
      <div className="space-y-3">
        {education.map((edu) => (
          <div key={edu.id}>
            <div className="flex items-baseline justify-between">
              <h3 className="font-semibold text-zinc-900">
                {edu.degree}
                {edu.fieldOfStudy && `, ${edu.fieldOfStudy}`}
              </h3>
              <span className="text-xs text-zinc-500">
                {edu.startDate} – {edu.endDate}
              </span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-zinc-600">{edu.school}</span>
              {edu.gpa && <span className="text-xs text-zinc-500">GPA: {edu.gpa}</span>}
            </div>
            {edu.description && (
              <p className="mt-1 text-xs leading-relaxed text-zinc-600">{edu.description}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
});

const ProjectsSection = React.memo(function ProjectsSection() {
  const projects = useResumeStore(useShallow(selectProjects));
  if (projects.length === 0) return null;

  return (
    <section className="mb-5">
      <h2 className="mb-3 font-serif text-sm font-bold uppercase tracking-wider text-zinc-900">
        Projects
      </h2>
      <div className="space-y-3">
        {projects.map((project) => (
          <div key={project.id}>
            <div className="flex items-baseline justify-between">
              <h3 className="font-semibold text-zinc-900">{project.name}</h3>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-zinc-500 hover:text-zinc-900"
                >
                  {project.link}
                </a>
              )}
            </div>
            {project.technologies && (
              <span className="text-xs text-zinc-500">{project.technologies}</span>
            )}
            {project.description && (
              <p className="mt-1 text-xs leading-relaxed text-zinc-600">{project.description}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
});

const SkillsSection = React.memo(function SkillsSection() {
  const skills = useResumeStore(useShallow(selectSkills));
  if (skills.length === 0) return null;

  return (
    <section>
      <h2 className="mb-3 font-serif text-sm font-bold uppercase tracking-wider text-zinc-900">
        Skills
      </h2>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="rounded bg-zinc-100 px-2 py-0.5 text-xs text-zinc-700"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
});

export const ModernTemplate = React.memo(function ModernTemplate() {
  return (
    <div className="resume-page">
      <HeaderSection />
      <ExperienceSection />
      <EducationSection />
      <ProjectsSection />
      <SkillsSection />
    </div>
  );
});

