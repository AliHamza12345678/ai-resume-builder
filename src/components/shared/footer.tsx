import { Container } from './container';

export function Footer() {
  return (
    <footer className="w-full border-t border-zinc-200 bg-zinc-50 py-8 dark:border-zinc-800 dark:bg-zinc-950">
      <Container className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          &copy; {new Date().getFullYear()} AI Resume Builder. All rights reserved.
        </p>
        <div className="flex items-center gap-4 text-sm text-zinc-500 dark:text-zinc-400">
          <a href="#" className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100">
            Privacy
          </a>
          <a href="#" className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100">
            Terms
          </a>
        </div>
      </Container>
    </footer>
  );
}
