import type { Metadata } from 'next';
import { Geist, Playfair_Display } from 'next/font/google';
import './globals.css';
import { Header, Footer } from '@/components/shared';
import { ThemeProvider } from '@/components/providers/theme-provider';

const geist = Geist({
  variable: '--font-geist',
  subsets: ['latin'],
});

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'AI Resume Builder',
  description:
    'Build ATS-friendly resumes with AI. Create professional, keyword-optimized resumes that pass applicant tracking systems.',
  keywords: ['resume builder', 'AI resume', 'ATS-friendly resume', 'AI resume builder'],
  authors: [{ name: 'AI Resume Builder' }],
  openGraph: {
    title: 'AI Resume Builder',
    description: 'Build ATS-friendly resumes with AI',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${playfair.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col font-sans bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Header />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
