'use client';

import { Button } from '@/components/ui';
import { Container } from '@/components/shared';
import { Sparkles, ArrowRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="flex flex-1 items-center justify-center py-24 sm:py-32">
      <Container className="text-center">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-zinc-100 px-4 py-1.5 text-sm text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
          <Sparkles className="h-4 w-4" />
          Powered by AI
        </div>
        <h1 className="mb-6 text-5xl font-bold tracking-tight text-zinc-900 sm:text-6xl lg:text-7xl dark:text-zinc-100">
          AI Resume Builder
        </h1>
        <p className="mx-auto mb-10 max-w-xl text-xl leading-relaxed text-zinc-500 sm:text-2xl dark:text-zinc-400">
          Build ATS-friendly resumes with AI
        </p>
        <Button variant="primary" size="lg" className="group">
          Get Started
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </Button>
      </Container>
    </section>
  );
}
