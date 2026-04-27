'use client';

import React from 'react';
import { useShallow } from 'zustand/react/shallow';
import { motion, AnimatePresence } from 'framer-motion';
import { Input, Textarea, Button } from '@/components/ui';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui';
import type { Project } from '../../types/resume';
import { Plus, Trash2, FolderGit2, ExternalLink } from 'lucide-react';
import {
  useResumeStore,
  selectProjects,
  selectSetProjects,
} from '../../store/use-resume-store';

export const ProjectsStep = React.memo(function ProjectsStep() {
  const projects = useResumeStore(useShallow(selectProjects));
  const setProjects = useResumeStore(selectSetProjects);

  const addProject = () => {
    const newProject: Project = {
      id: crypto.randomUUID(),
      name: '',
      description: '',
      technologies: '',
      link: '',
    };
    setProjects([...projects, newProject]);
  };

  const removeProject = (id: string) => {
    setProjects(projects.filter((proj) => proj.id !== id));
  };

  const updateProject = (id: string, field: keyof Project, value: string) => {
    setProjects(
      projects.map((proj) => (proj.id === id ? { ...proj, [field]: value } : proj))
    );
  };

  return (
    <div className="space-y-6">
      <AnimatePresence mode="popLayout">
        {projects.map((proj, index) => (
          <motion.div
            key={proj.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-800">
                    <FolderGit2 className="h-5 w-5 text-zinc-600 dark:text-zinc-400" />
                  </div>
                  <div>
                    <CardTitle className="text-base">
                      {proj.name || `Project ${index + 1}`}
                    </CardTitle>
                    <CardDescription>
                      {proj.technologies || 'Add project details'}
                    </CardDescription>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeProject(proj.id)}
                  className="text-zinc-400 hover:text-red-500"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                      Project Name
                    </label>
                    <Input
                      placeholder="E-commerce Platform"
                      value={proj.name}
                      onChange={(e) => updateProject(proj.id, 'name', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                      Link
                    </label>
                    <div className="relative">
                      <Input
                        type="url"
                        placeholder="https://github.com/..."
                        value={proj.link}
                        onChange={(e) => updateProject(proj.id, 'link', e.target.value)}
                      />
                      {proj.link && (
                        <a
                          href={proj.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    Technologies Used
                  </label>
                  <Input
                    placeholder="React, Node.js, PostgreSQL, AWS"
                    value={proj.technologies}
                    onChange={(e) => updateProject(proj.id, 'technologies', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    Description
                  </label>
                  <Textarea
                    placeholder="Describe the project, your role, and key achievements..."
                    value={proj.description}
                    onChange={(e) => updateProject(proj.id, 'description', e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </AnimatePresence>

      <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
        <Button
          variant="outline"
          onClick={addProject}
          className="w-full py-6 border-dashed"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Project
        </Button>
      </motion.div>

      {projects.length === 0 && (
        <div className="text-center py-12 text-zinc-400">
          <FolderGit2 className="mx-auto h-12 w-12 mb-4 opacity-50" />
          <p>No projects added yet. Click above to get started.</p>
        </div>
      )}
    </div>
  );
});

