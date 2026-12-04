// Tecnologias em linhas por categoria da API.

import type { Skill, SkillCategoryDto } from '../types';
import { TechLogo } from '../components/tech-logo';
import { Section } from '@/shared/ui/section';
import { ScrollReveal } from '@/shared/ui/scroll-reveal';
import { useI18n } from '@/shared/i18n/i18n-provider';

interface SkillsSectionProps {
  skills: Skill[];
  categories: SkillCategoryDto[];
}

export function SkillsSection({ skills, categories }: SkillsSectionProps) {
  const { t, pick } = useI18n();

  const groups = categories
    .map((category) => ({
      category,
      items: skills.filter((skill) => skill.categoryId === category.id),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <Section id="skills" title={t.skills.title} subtitle={t.skills.subtitle}>
      <ScrollReveal className="grid gap-8 md:gap-6">
        {groups.map(({ category, items }) => (
          <div key={category.id} className="grid gap-3 md:grid-cols-[200px_1fr] md:gap-8">
            <h3 id={`skills-${category.id}`} className="text-base font-medium tracking-tight md:pt-2">
              {pick(category.name)}
            </h3>

            <ul aria-labelledby={`skills-${category.id}`} className="flex flex-wrap gap-2">
              {items.map((skill) => (
                <li
                  key={skill.id}
                  className="tile-hover flex items-center gap-2.5 border border-rule bg-surface/40 px-3.5 py-2 text-sm"
                >
                  <TechLogo skill={skill} className="!size-4" />
                  {skill.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </ScrollReveal>
    </Section>
  );
}
