// Seção de projetos com o gerenciador de janelas.

import type { Project, Skill } from '../types';
import { WindowManager } from '../components/windows/window-manager';
import { Section } from '@/shared/ui/section';
import { useI18n } from '@/shared/i18n/i18n-provider';

interface ProjectsSectionProps {
  projects: Project[];
  skills: Skill[];
}

export function ProjectsSection({ projects, skills }: ProjectsSectionProps) {
  const { t } = useI18n();

  return (
    <Section id="projects" title={t.projects.title} subtitle={t.projects.subtitle}>
      <WindowManager projects={projects} skills={skills} />
    </Section>
  );
}
