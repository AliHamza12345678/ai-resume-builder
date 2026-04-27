import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center rounded-2xl border-2 px-3 py-1 text-xs font-semibold transition-all duration-200',
  {
    variants: {
      variant: {
        default: 'border-zinc-200 bg-zinc-100 text-zinc-900 hover:bg-zinc-200',
        primary: 'border-zinc-900 bg-zinc-900 text-white hover:bg-zinc-800',
        outline: 'border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50 hover:border-zinc-400',
        secondary: 'border-zinc-200 bg-zinc-50 text-zinc-600 hover:bg-zinc-100',
        destructive: 'border-red-200 bg-red-50 text-red-700 hover:bg-red-100',
        success: 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100',
        warning: 'border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
