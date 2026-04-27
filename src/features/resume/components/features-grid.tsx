import { Container } from '@/components/shared';
import { FeatureCard } from './feature-card';
import { Zap, Shield, LineChart, FileCheck } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'AI-Powered Writing',
    description:
      'Generate professional resume content with AI that understands your industry and experience level.',
  },
  {
    icon: Shield,
    title: 'ATS-Optimized',
    description:
      'Ensure your resume passes Applicant Tracking Systems with keyword optimization and proper formatting.',
  },
  {
    icon: LineChart,
    title: 'Performance Score',
    description:
      'Get real-time feedback on your resume with a detailed score and actionable improvement tips.',
  },
  {
    icon: FileCheck,
    title: 'Multiple Templates',
    description:
      'Choose from professionally designed templates tailored to different industries and career levels.',
  },
];

export function FeaturesGrid() {
  return (
    <section id="features" className="w-full bg-zinc-50 py-24 sm:py-32 dark:bg-zinc-950">
      <Container>
        <div className="mb-16 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 mb-4 dark:text-zinc-100">
            Everything you need to land your dream job
          </h2>
          <p className="text-lg text-zinc-500 max-w-2xl mx-auto dark:text-zinc-400">
            Our AI-powered platform provides all the tools you need to create a professional,
            ATS-friendly resume in minutes.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </Container>
    </section>
  );
}
