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

const Sidebar = React.memo(function Sidebar() {
  const personalInfo = useResumeStore(selectPersonalInfo);
  const skills = useResumeStore(useShallow(selectSkills));

  if (!personalInfo.fullName) return null;

  return (
    <aside className="w-[68mm] flex-shrink-0 bg-zinc-900 p-6 text-white">
      <div className="mb-6">
        <h1 className="text-xl font-bold leading-tight tracking-tight">
          {personalInfo.fullName}
        </h1>
        {personalInfo.summary && (
          <p className="mt-3 text-[10px] leading-relaxed text-zinc-400">{personalInfo.summary}</p>
        )}
      </div>

      <div className="mb-6 space-y-2">
        <h3 className="mb-2 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
          Contact
        </h3>
        {personalInfo.email && (
          <div className="flex items-center gap-2 text-[10px] text-zinc-300">
            <Mail className="h-3 w-3 text-zinc-500" />
            {personalInfo.email}
          </div>
        )}
        {personalInfo.phone && (
          <div className="flex items-center gap-2 text-[10px] text-zinc-300">
            <Phone className="h-3 w-3 text-zinc-500" />
            {personalInfo.phone}
          </div>
        )}
        {personalInfo.location && (
          <div className="flex items-center gap-2 text-[10px] text-zinc-300">
            <MapPin className="h-3 w-3 text-zinc-500" />
            {personalInfo.location}
          </div>
        )}
        {personalInfo.website && (
          <div className="flex items-center gap-2 text-[10px] text-zinc-300">
            <Globe className="h-3 w-3 text-zinc-500" />
            {personalInfo.website}
          </div>
        )}
        {personalInfo.linkedIn && (
          <div className="flex items-center gap-2 text-[10px] text-zinc-300">
            <ExternalLink className="h-3 w-3 text-zinc-500" />
            {personalInfo.linkedIn}
          </div>
        )}
      </div>

      {skills.length > 0 && (
        <div>
          <h3 className="mb-2 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
            Skills
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {skills.map((skill, index) => (
              <span
                key={index}
                className="rounded bg-zinc-800 px-2 py-1 text-[9px] text-zinc-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
});

const MainContent = React.memo(function MainContent() {
  const experience = useResumeStore(useShallow(selectExperience));
  const education = useResumeStore(useShallow(selectEducation));
  const projects = useResumeStore(useShallow(selectProjects));

  return (
    <div className="flex-1 p-6">
      {experience.length > 0 && (
        <section className="mb-6">
          <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-zinc-900">
            Experience
          </h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex items-baseline justify-between">
                  <h3 className="text-sm font-semibold text-zinc-900">{exp.position}</h3>
                  <span className="text-[10px] text-zinc-400">
                    {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-xs text-zinc-600">{exp.company}</span>
                  {exp.location && <span className="text-[10px] text-zinc-400">{exp.location}</span>}
                </div>
                {exp.description && (
                  <p className="mt-1 text-[11px] leading-relaxed text-zinc-600">{exp.description}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {education.length > 0 && (
        <section className="mb-6">
          <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-zinc-900">
            Education
          </h2>
          <div className="space-y-3">
            {education.map((edu) => (
              <div key={edu.id}>
                <div className="flex items-baseline justify-between">
                  <h3 className="text-sm font-semibold text-zinc-900">
                    {edu.degree}
                    {edu.fieldOfStudy && `, ${edu.fieldOfStudy}`}
                  </h3>
                  <span className="text-[10px] text-zinc-400">
                    {edu.startDate} – {edu.endDate}
                  </span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-xs text-zinc-600">{edu.school}</span>
                  {edu.gpa && <span className="text-[10px] text-zinc-400">GPA: {edu.gpa}</span>}
                </div>
                {edu.description && (
                  <p className="mt-1 text-[11px] leading-relaxed text-zinc-600">{edu.description}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {projects.length > 0 && (
        <section>
          <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-zinc-900">
            Projects
          </h2>
          <div className="space-y-3">
            {projects.map((project) => (
              <div key={project.id}>
                <div className="flex items-baseline justify-between">
                  <h3 className="text-sm font-semibold text-zinc-900">{project.name}</h3>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] text-zinc-400 hover:text-zinc-900"
                    >
                      {project.link}
                    </a>
                  )}
                </div>
                {project.technologies && (
                  <span className="text-[10px] text-zinc-400">{project.technologies}</span>
                )}
                {project.description && (
                  <p className="mt-1 text-[11px] leading-relaxed text-zinc-600">{project.description}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
});

export const CreativeTemplate = React.memo(function CreativeTemplate() {
  const personalInfo = useResumeStore(selectPersonalInfo);

  if (!personalInfo.fullName) {
    return (
      <div className="resume-page flex items-center justify-center text-zinc-400">
        <p className="text-sm">Start filling out your information to see the preview</p>
      </div>
    );
  }

  return (
    <div className="resume-page flex overflow-hidden p-0">
      <Sidebar />
      <MainContent />
    </div>
  );
});

