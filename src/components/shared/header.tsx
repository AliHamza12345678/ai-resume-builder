import { Container } from './container';
import { ThemeToggle } from './theme-toggle';
import { FileText } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/80 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/80">
      <Container className="flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <FileText className="h-6 w-6 text-zinc-900 dark:text-zinc-100" />
          <span className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">AI Resume Builder</span>
        </div>
        <div className="flex items-center gap-4">
          <nav className="hidden items-center gap-6 text-sm font-medium text-zinc-600 dark:text-zinc-400 sm:flex">
            <a href="#features" className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100">
              Features
            </a>
            <a href="#pricing" className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100">
              Pricing
            </a>
            <a href="#about" className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100">
              About
            </a>
          </nav>
          <ThemeToggle />
        </div>
      </Container>
    </header>
  );
}
