'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input, Textarea, FormField } from '@/components/ui';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui';
import { personalInfoSchema, type PersonalInfoFormData } from '../../lib/validation';
import type { PersonalInfo } from '../../types/resume';
import { useEffect } from 'react';
import {
  useResumeStore,
  selectPersonalInfo,
  selectSetPersonalInfo,
} from '../../store/use-resume-store';

export function PersonalInfoStep() {
  const personalInfo = useResumeStore(selectPersonalInfo);
  const setPersonalInfo = useResumeStore(selectSetPersonalInfo);

  const {
    register,
    formState: { errors, dirtyFields },
    watch,
  } = useForm<PersonalInfoFormData>({
    resolver: zodResolver(personalInfoSchema),
    mode: 'onBlur',
    defaultValues: {
      fullName: personalInfo.fullName,
      email: personalInfo.email,
      phone: personalInfo.phone,
      location: personalInfo.location,
      website: personalInfo.website,
      linkedIn: personalInfo.linkedIn,
      summary: personalInfo.summary,
    },
  });

  // Watch all fields and sync to store in real-time
  const watchedValues = watch();
  useEffect(() => {
    setPersonalInfo(watchedValues as PersonalInfo);
  }, [watchedValues, setPersonalInfo]);

  const getFieldState = (fieldName: keyof PersonalInfoFormData) => {
    const isDirty = dirtyFields[fieldName];
    const hasError = errors[fieldName];
    return {
      isDirty: !!isDirty,
      isValid: isDirty && !hasError,
      error: hasError?.message,
    };
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Basic Information</CardTitle>
          <CardDescription>
            Let&apos;s start with your contact details and professional summary.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Full Name" required {...getFieldState('fullName')}>
              <Input
                placeholder="John Doe"
                error={!!errors.fullName && !!dirtyFields.fullName}
                success={!!dirtyFields.fullName && !errors.fullName}
                {...register('fullName')}
              />
            </FormField>

            <FormField label="Email" required {...getFieldState('email')}>
              <Input
                type="email"
                placeholder="john@example.com"
                error={!!errors.email && !!dirtyFields.email}
                success={!!dirtyFields.email && !errors.email}
                {...register('email')}
              />
            </FormField>

            <FormField label="Phone" {...getFieldState('phone')}>
              <Input
                type="tel"
                placeholder="+1 (555) 000-0000"
                error={!!errors.phone && !!dirtyFields.phone}
                success={!!dirtyFields.phone && !errors.phone}
                {...register('phone')}
              />
            </FormField>

            <FormField label="Location" {...getFieldState('location')}>
              <Input
                placeholder="San Francisco, CA"
                error={!!errors.location && !!dirtyFields.location}
                success={!!dirtyFields.location && !errors.location}
                {...register('location')}
              />
            </FormField>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Online Presence</CardTitle>
          <CardDescription>Add your professional profiles and portfolio.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Website / Portfolio" {...getFieldState('website')}>
              <Input
                type="url"
                placeholder="https://johndoe.com"
                error={!!errors.website && !!dirtyFields.website}
                success={!!dirtyFields.website && !errors.website}
                {...register('website')}
              />
            </FormField>

            <FormField label="LinkedIn" {...getFieldState('linkedIn')}>
              <Input
                placeholder="linkedin.com/in/johndoe"
                error={!!errors.linkedIn && !!dirtyFields.linkedIn}
                success={!!dirtyFields.linkedIn && !errors.linkedIn}
                {...register('linkedIn')}
              />
            </FormField>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Professional Summary</CardTitle>
          <CardDescription>
            Write a brief overview of your professional background and goals.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FormField
            label="Summary"
            {...getFieldState('summary')}
            hint="Tip: Keep it under 150 words for maximum impact."
          >
            <Textarea
              placeholder="Experienced software engineer with 5+ years building scalable web applications..."
              error={!!errors.summary && !!dirtyFields.summary}
              success={!!dirtyFields.summary && !errors.summary}
              {...register('summary')}
            />
          </FormField>
        </CardContent>
      </Card>
    </div>
  );
}

