// Trajetória: experiência em linha do tempo e formação em coluna lateral.

import type { TimelineEntry } from '../types';
import { Section } from '@/shared/ui/section';
import { ScrollReveal } from '@/shared/ui/scroll-reveal';
import { useI18n } from '@/shared/i18n/i18n-provider';
import { cn } from '@/shared/lib/cn';

interface ExperienceSectionProps {
  entries: TimelineEntry[];
}

export function ExperienceSection({ entries }: ExperienceSectionProps) {
  const { t, pick } = useI18n();

  const experiences = entries.filter((entry) => entry.kind === 'experience');
  const education = entries.filter((entry) => entry.kind === 'education');

  const period = ({ startDate, endDate }: TimelineEntry): string => {
    if (!endDate) return `${startDate} ${t.experience.rangeTo} ${t.experience.present}`;
    if (startDate === endDate) return startDate;
    return `${startDate} ${t.experience.rangeTo} ${endDate}`;
  };

  const descriptionLines = (entry: TimelineEntry): string[] =>
    pick(entry.description)
      .split(/\n+/)
      .map((line) => line.trim())
      .filter(Boolean);

  return (
    <Section id="experience" title={t.experience.title} subtitle={t.experience.subtitle}>
      <div className="grid gap-14 lg:grid-cols-[1fr_340px] lg:gap-16">
        {experiences.length > 0 && (
          <div>
            <h3 className="mb-8 text-xl font-medium tracking-tight">{t.experience.experience}</h3>

            <ol className="ml-1 border-l border-rule">
              {experiences.map((entry) => (
                <li key={entry.id} className="relative pb-10 pl-7 last:pb-0">
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute -left-[5px] top-2.5 size-[9px] rounded-full border border-accent',
                      entry.isCurrent ? 'bg-accent' : 'bg-canvas',
                    )}
                  />

                  <ScrollReveal>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                      <h4 className="font-display text-lg font-medium tracking-tight">{pick(entry.role)}</h4>
                      <p className="text-sm text-ink-muted tabular">{period(entry)}</p>
                    </div>

                    <p className="mt-1 flex flex-wrap gap-x-3 text-sm text-ink-muted">
                      <span className="text-accent">{entry.org}</span>
                      {entry.location && <span>{entry.location}</span>}
                    </p>

                    <div className="mt-3 grid max-w-2xl gap-2 leading-relaxed text-ink-muted">
                      {descriptionLines(entry).map((line) => (
                        <p key={line} className="text-pretty">
                          {line}
                        </p>
                      ))}
                    </div>
                  </ScrollReveal>
                </li>
              ))}
            </ol>
          </div>
        )}

        {education.length > 0 && (
          <div>
            <h3 className="mb-8 text-xl font-medium tracking-tight">{t.experience.education}</h3>

            <ul className="grid gap-6">
              {education.map((entry) => (
                <li key={entry.id} className="border-b border-rule pb-6 last:border-b-0 last:pb-0">
                  <ScrollReveal>
                    <h4 className="font-display font-medium leading-snug tracking-tight">{pick(entry.role)}</h4>
                    <p className="mt-1 flex flex-wrap justify-between gap-x-4 text-sm text-ink-muted">
                      <span className="text-accent">{entry.org}</span>
                      <span className="tabular">{period(entry)}</span>
                    </p>

                    {descriptionLines(entry).map((line) => (
                      <p key={line} className="mt-2 text-sm leading-relaxed text-ink-muted text-pretty">
                        {line}
                      </p>
                    ))}
                  </ScrollReveal>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Section>
  );
}
