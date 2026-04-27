'use client';

import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShallow } from 'zustand/react/shallow';
import { Input, Textarea, Button, FormField } from '@/components/ui';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui';
import { educationSchema } from '../../lib/validation';
import type { Education } from '../../types/resume';
import { Plus, Trash2, GraduationCap } from 'lucide-react';
import { z } from 'zod';
import {
  useResumeStore,
  selectEducation,
  selectSetEducation,
} from '../../store/use-resume-store';

function validateEducation(edu: Education): Record<string, string> {
  const errors: Record<string, string> = {};
  try {
    educationSchema.parse(edu);
  } catch (err) {
    if (err instanceof z.ZodError) {
      err.issues.forEach((issue) => {
        const field = issue.path[0] as string;
        errors[field] = issue.message;
      });
    }
  }
  return errors;
}

export const EducationStep = React.memo(function EducationStep() {
  const education = useResumeStore(useShallow(selectEducation));
  const setEducation = useResumeStore(selectSetEducation);

  const [touchedIds, setTouchedIds] = useState<Set<string>>(new Set());
  const [errors, setErrors] = useState<Record<string, Record<string, string>>>({});

  const validateAll = useCallback(() => {
    const newErrors: Record<string, Record<string, string>> = {};
    let allValid = true;
    education.forEach((edu) => {
      const eduErrors = validateEducation(edu);
      newErrors[edu.id] = eduErrors;
      if (Object.keys(eduErrors).length > 0) allValid = false;
    });
    setErrors(newErrors);
    return allValid;
  }, [education]);

  const addEducation = () => {
    const newEducation: Education = {
      id: crypto.randomUUID(),
      school: '',
      degree: '',
      fieldOfStudy: '',
      startDate: '',
      endDate: '',
      gpa: '',
      description: '',
    };
    setEducation([...education, newEducation]);
  };

  const removeEducation = (id: string) => {
    setEducation(education.filter((edu) => edu.id !== id));
    setTouchedIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    const updated = education.map((edu) =>
      edu.id === id ? { ...edu, [field]: value } : edu
    );
    setEducation(updated);

    const edu = updated.find((e) => e.id === id);
    if (edu && touchedIds.has(id)) {
      const eduErrors = validateEducation(edu);
      setErrors((prev) => ({
        ...prev,
        [id]: eduErrors,
      }));
    }
  };

  const handleBlur = (id: string) => {
    setTouchedIds((prev) => new Set(prev).add(id));
    const edu = education.find((e) => e.id === id);
    if (edu) {
      const eduErrors = validateEducation(edu);
      setErrors((prev) => ({
        ...prev,
        [id]: eduErrors,
      }));
    }
  };

  const getFieldError = (id: string, field: string): string | undefined => {
    if (!touchedIds.has(id)) return undefined;
    return errors[id]?.[field];
  };

  const getFieldSuccess = (id: string, field: string, value: string): boolean => {
    if (!touchedIds.has(id)) return false;
    return !!value && !errors[id]?.[field];
  };

  return (
    <div className="space-y-6">
      <AnimatePresence mode="popLayout">
        {education.map((edu, index) => (
          <motion.div
            key={edu.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <span className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-800">
                    <GraduationCap className="h-5 w-5 text-zinc-600 dark:text-zinc-400" />
                  </span>
                  <span>
                    <CardTitle className="text-base">
                      {edu.school || `Education ${index + 1}`}
                    </CardTitle>
                    <CardDescription>
                      {edu.degree && edu.fieldOfStudy
                        ? `${edu.degree} in ${edu.fieldOfStudy}`
                        : 'Fill in your education details'}
                    </CardDescription>
                  </span>
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeEducation(edu.id)}
                  className="text-zinc-400 hover:text-red-500"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField
                    label="School / University"
                    required
                    error={getFieldError(edu.id, 'school')}
                    isDirty={touchedIds.has(edu.id)}
                    isValid={getFieldSuccess(edu.id, 'school', edu.school)}
                  >
                    <Input
                      placeholder="Stanford University"
                      value={edu.school}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        updateEducation(edu.id, 'school', e.target.value)
                      }
                      onBlur={() => handleBlur(edu.id)}
                      error={!!getFieldError(edu.id, 'school')}
                      success={getFieldSuccess(edu.id, 'school', edu.school)}
                    />
                  </FormField>

                  <FormField
                    label="Degree"
                    required
                    error={getFieldError(edu.id, 'degree')}
                    isDirty={touchedIds.has(edu.id)}
                    isValid={getFieldSuccess(edu.id, 'degree', edu.degree)}
                  >
                    <Input
                      placeholder="Bachelor of Science"
                      value={edu.degree}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        updateEducation(edu.id, 'degree', e.target.value)
                      }
                      onBlur={() => handleBlur(edu.id)}
                      error={!!getFieldError(edu.id, 'degree')}
                      success={getFieldSuccess(edu.id, 'degree', edu.degree)}
                    />
                  </FormField>

                  <FormField
                    label="Field of Study"
                    error={getFieldError(edu.id, 'fieldOfStudy')}
                    isDirty={touchedIds.has(edu.id)}
                    isValid={getFieldSuccess(edu.id, 'fieldOfStudy', edu.fieldOfStudy)}
                  >
                    <Input
                      placeholder="Computer Science"
                      value={edu.fieldOfStudy}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        updateEducation(edu.id, 'fieldOfStudy', e.target.value)
                      }
                      onBlur={() => handleBlur(edu.id)}
                      error={!!getFieldError(edu.id, 'fieldOfStudy')}
                      success={getFieldSuccess(edu.id, 'fieldOfStudy', edu.fieldOfStudy)}
                    />
                  </FormField>

                  <FormField
                    label="GPA"
                    error={getFieldError(edu.id, 'gpa')}
                    isDirty={touchedIds.has(edu.id)}
                    isValid={getFieldSuccess(edu.id, 'gpa', edu.gpa)}
                  >
                    <Input
                      placeholder="3.8 / 4.0"
                      value={edu.gpa}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        updateEducation(edu.id, 'gpa', e.target.value)
                      }
                      onBlur={() => handleBlur(edu.id)}
                      error={!!getFieldError(edu.id, 'gpa')}
                      success={getFieldSuccess(edu.id, 'gpa', edu.gpa)}
                    />
                  </FormField>

                  <FormField
                    label="Start Date"
                    error={getFieldError(edu.id, 'startDate')}
                    isDirty={touchedIds.has(edu.id)}
                    isValid={getFieldSuccess(edu.id, 'startDate', edu.startDate)}
                  >
                    <Input
                      type="month"
                      value={edu.startDate}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        updateEducation(edu.id, 'startDate', e.target.value)
                      }
                      onBlur={() => handleBlur(edu.id)}
                      error={!!getFieldError(edu.id, 'startDate')}
                      success={getFieldSuccess(edu.id, 'startDate', edu.startDate)}
                    />
                  </FormField>

                  <FormField
                    label="End Date"
                    error={getFieldError(edu.id, 'endDate')}
                    isDirty={touchedIds.has(edu.id)}
                    isValid={getFieldSuccess(edu.id, 'endDate', edu.endDate)}
                  >
                    <Input
                      type="month"
                      value={edu.endDate}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        updateEducation(edu.id, 'endDate', e.target.value)
                      }
                      onBlur={() => handleBlur(edu.id)}
                      error={!!getFieldError(edu.id, 'endDate')}
                      success={getFieldSuccess(edu.id, 'endDate', edu.endDate)}
                    />
                  </FormField>
                </div>

                <FormField
                  label="Description"
                  error={getFieldError(edu.id, 'description')}
                  isDirty={touchedIds.has(edu.id)}
                  isValid={getFieldSuccess(edu.id, 'description', edu.description)}
                >
                  <Textarea
                    placeholder="Relevant coursework, achievements, activities..."
                    value={edu.description}
                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                      updateEducation(edu.id, 'description', e.target.value)
                    }
                    onBlur={() => handleBlur(edu.id)}
                    error={!!getFieldError(edu.id, 'description')}
                    success={getFieldSuccess(edu.id, 'description', edu.description)}
                  />
                </FormField>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </AnimatePresence>

      <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
        <Button
          variant="outline"
          onClick={addEducation}
          className="w-full py-6 border-dashed"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Education
        </Button>
      </motion.div>

      {education.length === 0 && (
        <div className="text-center py-12 text-zinc-400">
          <GraduationCap className="mx-auto h-12 w-12 mb-4 opacity-50" />
          <p>No education added yet. Click above to get started.</p>
        </div>
      )}
    </div>
  );
});

