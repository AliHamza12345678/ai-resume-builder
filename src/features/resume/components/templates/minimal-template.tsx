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
    <header className="mb-8 text-center">
      <h1 className="text-2xl font-light tracking-wide text-zinc-900">
        {personalInfo.fullName}
      </h1>
      <div className="mt-2 flex flex-wrap justify-center gap-x-3 gap-y-1 text-[11px] text-zinc-400">
        {personalInfo.email && (
          <span className="flex items-center gap-1">
            <Mail className="h-2.5 w-2.5" />
            {personalInfo.email}
          </span>
        )}
        {personalInfo.phone && (
          <span className="flex items-center gap-1">
            <Phone className="h-2.5 w-2.5" />
            {personalInfo.phone}
          </span>
        )}
        {personalInfo.location && (
          <span className="flex items-center gap-1">
            <MapPin className="h-2.5 w-2.5" />
            {personalInfo.location}
          </span>
        )}
        {personalInfo.website && (
          <span className="flex items-center gap-1">
            <Globe className="h-2.5 w-2.5" />
            {personalInfo.website}
          </span>
        )}
        {personalInfo.linkedIn && (
          <span className="flex items-center gap-1">
            <ExternalLink className="h-2.5 w-2.5" />
            {personalInfo.linkedIn}
          </span>
        )}
      </div>
      {personalInfo.summary && (
        <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-zinc-500">
          {personalInfo.summary}
        </p>
      )}
    </header>
  );
});

const ExperienceSection = React.memo(function ExperienceSection() {
  const experience = useResumeStore(useShallow(selectExperience));
  if (experience.length === 0) return null;

  return (
    <section className="mb-6">
      <h2 className="mb-4 text-[10px] font-normal uppercase tracking-[0.2em] text-zinc-400">
        Experience
      </h2>
      <div className="space-y-5">
        {experience.map((exp) => (
          <div key={exp.id} className="border-l border-zinc-200 pl-4">
            <div className="flex items-baseline justify-between">
              <h3 className="text-sm font-medium text-zinc-800">{exp.position}</h3>
              <span className="text-[10px] text-zinc-400">
                {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
              </span>
            </div>
            <div className="mt-0.5 flex items-baseline justify-between">
              <span className="text-xs text-zinc-500">{exp.company}</span>
              {exp.location && <span className="text-[10px] text-zinc-400">{exp.location}</span>}
            </div>
            {exp.description && (
              <p className="mt-1.5 text-[11px] leading-relaxed text-zinc-500">{exp.description}</p>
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
    <section className="mb-6">
      <h2 className="mb-4 text-[10px] font-normal uppercase tracking-[0.2em] text-zinc-400">
        Education
      </h2>
      <div className="space-y-4">
        {education.map((edu) => (
          <div key={edu.id} className="border-l border-zinc-200 pl-4">
            <div className="flex items-baseline justify-between">
              <h3 className="text-sm font-medium text-zinc-800">
                {edu.degree}
                {edu.fieldOfStudy && `, ${edu.fieldOfStudy}`}
              </h3>
              <span className="text-[10px] text-zinc-400">
                {edu.startDate} – {edu.endDate}
              </span>
            </div>
            <div className="mt-0.5 flex items-baseline justify-between">
              <span className="text-xs text-zinc-500">{edu.school}</span>
              {edu.gpa && <span className="text-[10px] text-zinc-400">GPA: {edu.gpa}</span>}
            </div>
            {edu.description && (
              <p className="mt-1.5 text-[11px] leading-relaxed text-zinc-500">{edu.description}</p>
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
    <section className="mb-6">
      <h2 className="mb-4 text-[10px] font-normal uppercase tracking-[0.2em] text-zinc-400">
        Projects
      </h2>
      <div className="space-y-4">
        {projects.map((project) => (
          <div key={project.id} className="border-l border-zinc-200 pl-4">
            <div className="flex items-baseline justify-between">
              <h3 className="text-sm font-medium text-zinc-800">{project.name}</h3>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] text-zinc-400 hover:text-zinc-700"
                >
                  {project.link}
                </a>
              )}
            </div>
            {project.technologies && (
              <span className="text-[10px] text-zinc-400">{project.technologies}</span>
            )}
            {project.description && (
              <p className="mt-1.5 text-[11px] leading-relaxed text-zinc-500">{project.description}</p>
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
      <h2 className="mb-4 text-[10px] font-normal uppercase tracking-[0.2em] text-zinc-400">
        Skills
      </h2>
      <div className="flex flex-wrap gap-x-4 gap-y-1">
        {skills.map((skill, index) => (
          <span key={index} className="text-xs text-zinc-500">
            {skill}
            {index < skills.length - 1 && (
              <span className="ml-4 text-zinc-300">•</span>
            )}
          </span>
        ))}
      </div>
    </section>
  );
});

export const MinimalTemplate = React.memo(function MinimalTemplate() {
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

