'use client';

import {
  Button,
  Input,
  Textarea,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Badge,
  Modal,
  ModalTrigger,
  ModalContent,
  ModalHeader,
  ModalTitle,
  ModalDescription,
  ModalFooter,
  ModalClose,
} from '@/components/ui';
import { Container } from '@/components/shared';
import { Zap, Shield, Palette } from 'lucide-react';

export default function DesignSystemPage() {
  return (
    <Container className="py-16">
      <div className="mb-16 space-y-4">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900">Design System</h1>
        <p className="text-lg text-zinc-500">
          A comprehensive set of UI components built with Tailwind CSS.
        </p>
      </div>

      {/* Buttons */}
      <section className="mb-16 space-y-6">
        <h2 className="text-2xl font-semibold text-zinc-900">Buttons</h2>
        <p className="text-zinc-500">
          Rounded-2xl, smooth hover transitions with lift and shadow effects.
        </p>
        <div className="flex flex-wrap gap-4">
          <Button variant="primary">Primary Button</Button>
          <Button variant="outline">Outline Button</Button>
          <Button variant="ghost">Ghost Button</Button>
          <Button variant="destructive">Destructive</Button>
        </div>
        <div className="flex flex-wrap gap-4">
          <Button size="sm">Small Button</Button>
          <Button size="default">Default Button</Button>
          <Button size="lg">Large Button</Button>
        </div>
      </section>

      {/* Inputs */}
      <section className="mb-16 space-y-6">
        <h2 className="text-2xl font-semibold text-zinc-900">Form Controls</h2>
        <p className="text-zinc-500">Rounded-2xl inputs with focus rings and hover elevation.</p>
        <div className="grid gap-6 max-w-md">
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-700">Full Name</label>
            <Input placeholder="Enter your full name" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-700">Email</label>
            <Input type="email" placeholder="you@example.com" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-700">Bio</label>
            <Textarea placeholder="Tell us about yourself..." />
          </div>
        </div>
      </section>

      {/* Cards */}
      <section className="mb-16 space-y-6">
        <h2 className="text-2xl font-semibold text-zinc-900">Cards</h2>
        <p className="text-zinc-500">Hover elevation with shadow-lift and border highlighting.</p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-100">
                <Zap className="h-6 w-6 text-zinc-900" />
              </div>
              <CardTitle>Lightning Fast</CardTitle>
              <CardDescription>
                Optimized for speed and performance with zero compromise.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-100">
                <Shield className="h-6 w-6 text-zinc-900" />
              </div>
              <CardTitle>Secure by Default</CardTitle>
              <CardDescription>Built with security best practices at every layer.</CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-100">
                <Palette className="h-6 w-6 text-zinc-900" />
              </div>
              <CardTitle>Beautiful Design</CardTitle>
              <CardDescription>Crafted with attention to every pixel and detail.</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Badges */}
      <section className="mb-16 space-y-6">
        <h2 className="text-2xl font-semibold text-zinc-900">Badges</h2>
        <p className="text-zinc-500">Rounded-2xl labels for status, categories, and tags.</p>
        <div className="flex flex-wrap gap-3">
          <Badge variant="default">Default</Badge>
          <Badge variant="primary">Primary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="destructive">Destructive</Badge>
        </div>
      </section>

      {/* Modal */}
      <section className="mb-16 space-y-6">
        <h2 className="text-2xl font-semibold text-zinc-900">Modal</h2>
        <p className="text-zinc-500">
          Accessible dialog with backdrop blur, animations, and focus trapping.
        </p>
        <Modal>
          <ModalTrigger asChild>
            <Button variant="outline">Open Modal</Button>
          </ModalTrigger>
          <ModalContent>
            <ModalHeader>
              <ModalTitle>Confirm Action</ModalTitle>
              <ModalDescription>
                This action cannot be undone. Are you sure you want to proceed?
              </ModalDescription>
            </ModalHeader>
            <ModalFooter>
              <ModalClose asChild>
                <Button variant="ghost">Cancel</Button>
              </ModalClose>
              <ModalClose asChild>
                <Button variant="destructive">Continue</Button>
              </ModalClose>
            </ModalFooter>
          </ModalContent>
        </Modal>
      </section>
    </Container>
  );
}
