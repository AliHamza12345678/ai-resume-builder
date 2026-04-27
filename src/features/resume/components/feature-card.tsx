import { Card, CardContent, CardTitle, CardDescription } from '@/components/ui';
import { type LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
  return (
    <Card className="group">
      <CardContent className="pt-6">
        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-100 transition-all duration-300 group-hover:bg-zinc-900 group-hover:text-white dark:bg-zinc-800 dark:group-hover:bg-zinc-100 dark:group-hover:text-zinc-900">
          <Icon className="h-6 w-6 text-zinc-900 transition-colors group-hover:text-white dark:text-zinc-100 dark:group-hover:text-zinc-900" />
        </div>
        <CardTitle className="mb-2">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardContent>
    </Card>
  );
}
