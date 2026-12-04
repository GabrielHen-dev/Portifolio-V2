// Casca de seção com título, hairline e subtítulo.

import type { ReactNode } from 'react';
import { cn } from '@/shared/lib/cn';
import { ScrollReveal } from './scroll-reveal';

interface SectionProps {
  id: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}

export function Section({ id, title, subtitle, children, className }: SectionProps) {
  return (
    <section id={id} className={cn('scroll-mt-16 py-16 md:py-24', className)}>
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <ScrollReveal className="mb-10 md:mb-12">
          <h2 className="text-3xl font-semibold leading-tight text-balance md:text-4xl">{title}</h2>

          {subtitle && (
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-muted text-pretty">{subtitle}</p>
          )}
        </ScrollReveal>

        {children}
      </div>
    </section>
  );
}
