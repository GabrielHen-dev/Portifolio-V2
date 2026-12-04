// Janela arrastável de projeto com chips de tecnologia.

import { motion } from 'motion/react';
import { ArrowUpRight, Github } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { Project, Skill } from '../../types';
import { TechLogo } from '../tech-logo';
import { useI18n } from '@/shared/i18n/i18n-provider';
import { cn } from '@/shared/lib/cn';

interface ProjectWindowProps {
  project: Project;
  skills: Skill[];
  dragBounds?: { top: number; left: number; right: number; bottom: number };
  position: { x: number; y: number };
  width?: number;
  zIndex: number;
  onFocus: () => void;
  draggable: boolean;
  onMeasure?: (height: number) => void;
}

export function ProjectWindow({
  project,
  skills,
  dragBounds,
  position,
  width,
  zIndex,
  onFocus,
  draggable,
  onMeasure,
}: ProjectWindowProps) {
  const { t, pick } = useI18n();

  const elementRef = useRef<HTMLElement>(null);
  const measureRef = useRef(onMeasure);
  measureRef.current = onMeasure;

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new ResizeObserver(() => {
      measureRef.current?.(element.offsetHeight);
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, [draggable]);

  const projectSkills = skills.filter((skill) => project.skillIds.includes(skill.id));

  const content = (
    <>
      <div
        className={cn(
          'flex items-center gap-3 border-b border-rule px-6 py-3.5',
          draggable && 'cursor-grab active:cursor-grabbing',
        )}
      >
        <h3 className="truncate text-lg font-medium tracking-tight">{pick(project.title)}</h3>

        {project.featured && <span className="ml-auto shrink-0 text-sm text-gold">{t.projects.featured}</span>}
      </div>

      <div className="p-6">
        {project.coverUrl && (
          <img
            src={project.coverUrl}
            alt=""
            loading="lazy"
            decoding="async"
            className="mb-5 aspect-video w-full object-cover"

            draggable={false}
          />
        )}

        <p className="leading-relaxed text-ink-muted text-pretty">{pick(project.description)}</p>

        {projectSkills.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {projectSkills.map((skill) => (
              <li
                key={skill.id}
                className="flex items-center gap-1.5 border border-rule bg-surface-raised/60 px-2 py-1 text-xs text-ink-muted"
              >
                <TechLogo skill={skill} className="!size-3.5" />
                {skill.name}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-rule pt-4">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"

              rel="noopener noreferrer"
              className="link-underline inline-flex items-center gap-1.5 text-sm text-ink-muted transition-colors hover:text-ink"
            >
              <Github className="size-4" aria-hidden="true" />
              {t.projects.repo}
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline inline-flex items-center gap-1.5 text-sm text-accent"
            >
              {t.projects.demo}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </>
  );

  if (!draggable) {
    return (
      <article
        ref={elementRef}
        className="border border-rule bg-surface transition-colors focus-within:border-accent/60"
      >
        {content}
      </article>
    );
  }

  return (
    <motion.article
      ref={elementRef}
      drag
      dragConstraints={dragBounds}
      dragElastic={0.12}
      dragMomentum
      dragTransition={{ bounceStiffness: 240, bounceDamping: 26 }}
      onPointerDown={onFocus}
      onFocusCapture={onFocus}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ type: 'spring', stiffness: 220, damping: 26 }}
      whileDrag={{ boxShadow: 'var(--shadow-overlay)' }}
      style={{ zIndex, width, left: position.x, top: position.y }}
      className="absolute border border-rule bg-surface transition-colors focus-within:border-accent/60"
    >
      {content}
    </motion.article>
  );
}
