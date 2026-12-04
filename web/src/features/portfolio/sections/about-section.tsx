// Sobre: foto (ou monograma), bio em parágrafos e destaque.

import type { SiteContent } from '../types';
import { Section } from '@/shared/ui/section';
import { ScrollReveal } from '@/shared/ui/scroll-reveal';
import { useI18n } from '@/shared/i18n/i18n-provider';

interface AboutSectionProps {
  content: SiteContent;
}

export function AboutSection({ content }: AboutSectionProps) {
  const { t, pick } = useI18n();

  const photo = pick(content['about.photo']);
  const highlight = pick(content['about.profile']);
  const paragraphs = pick(content['about.body'])
    .split(/\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <Section id="about" title={pick(content['about.title']) || t.nav.about}>
      <div className="grid gap-10 md:grid-cols-[300px_1fr] md:gap-16">
        <ScrollReveal direction="right">
          <figure className="group relative mx-auto w-56 md:mx-0 md:w-full">
            {photo ? (

              <img
                src={photo}
                alt="Gabriel Henrique Costa Oliveira"
                loading="lazy"
                className="aspect-[4/5] w-full border border-rule object-cover grayscale transition duration-500 group-hover:grayscale-0"
              />
            ) : (

              <div
                aria-hidden="true"
                className="grid aspect-[4/5] w-full place-items-center border border-rule bg-surface/40"
              >
                <span className="font-display text-7xl font-semibold tracking-tight text-ink-muted/35">
                  GO
                </span>
              </div>
            )}

            <span aria-hidden="true" className="absolute -left-px -top-px size-5 border-l-2 border-t-2 border-accent" />
            <span aria-hidden="true" className="absolute -bottom-px -right-px size-5 border-b-2 border-r-2 border-accent" />
          </figure>
        </ScrollReveal>

        <ScrollReveal>
          <div className="grid max-w-2xl gap-5 text-lg leading-relaxed text-ink-muted">
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-pretty">
                {paragraph}
              </p>
            ))}
          </div>

          {highlight && (
            <p className="mt-8 max-w-2xl border-l-2 border-accent pl-5 leading-relaxed text-pretty">{highlight}</p>
          )}
        </ScrollReveal>
      </div>
    </Section>
  );
}
