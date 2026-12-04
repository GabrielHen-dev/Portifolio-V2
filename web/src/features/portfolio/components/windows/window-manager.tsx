// Gerencia posições, empilhamento e organização das janelas.

import { LayoutGrid } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Project, Skill } from '../../types';
import { ProjectWindow } from './project-window';
import { useI18n } from '@/shared/i18n/i18n-provider';
import { useIsDesktop } from '@/shared/hooks/use-media-query';

interface WindowManagerProps {
  projects: Project[];
  skills: Skill[];
}

const MIN_WINDOW_WIDTH = 340;
const MAX_COLUMNS = 2;
const WINDOW_GAP = 20;

const estimateHeight = (project: Project): number => (project.coverUrl ? 580 : 320);

interface Layout {
  positions: Record<string, { x: number; y: number }>;
  contentHeight: number;
}

export function WindowManager({ projects, skills }: WindowManagerProps) {
  const { t } = useI18n();
  const isDesktop = useIsDesktop();
  const containerRef = useRef<HTMLDivElement>(null);

  const [layoutKey, setLayoutKey] = useState(0);
  const [zOrder, setZOrder] = useState<string[]>(() => projects.map((p) => p.id));
  const [containerWidth, setContainerWidth] = useState(0);
  const [heights, setHeights] = useState<Record<string, number>>({});

  useEffect(() => {
    setZOrder(projects.map((p) => p.id));
  }, [projects]);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const observer = new ResizeObserver(() => {
      setContainerWidth(element.clientWidth);
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, [isDesktop]);

  const measure = useCallback((id: string, height: number) => {
    setHeights((current) => (current[id] === height ? current : { ...current, [id]: height }));
  }, []);

  const bringToFront = useCallback((id: string) => {
    setZOrder((current) => [...current.filter((item) => item !== id), id]);
  }, []);

  const organize = useCallback(() => {
    setLayoutKey((value) => value + 1);
    setZOrder(projects.map((p) => p.id));
  }, [projects]);

  const isContainerMeasured = containerWidth > 0;
  const fittingColumns = Math.floor((containerWidth + WINDOW_GAP) / (MIN_WINDOW_WIDTH + WINDOW_GAP));
  const columnCount = Math.min(MAX_COLUMNS, Math.max(1, fittingColumns));
  const windowWidth = (containerWidth - WINDOW_GAP * (columnCount - 1)) / columnCount;

  const layout = useMemo<Layout>(() => {
    const positions: Record<string, { x: number; y: number }> = {};
    let rowTop = 0;

    for (let start = 0; start < projects.length; start += columnCount) {
      const row = projects.slice(start, start + columnCount);

      row.forEach((project, column) => {
        positions[project.id] = { x: column * (windowWidth + WINDOW_GAP), y: rowTop };
      });

      rowTop += Math.max(...row.map((project) => heights[project.id] ?? estimateHeight(project))) + WINDOW_GAP;
    }

    const contentHeight = Math.max(0, rowTop - WINDOW_GAP);

    return { positions, contentHeight };
  }, [projects, columnCount, windowWidth, heights]);

  if (projects.length === 0) {
    return <p className="text-ink-muted">{t.projects.empty}</p>;
  }

  if (!isDesktop) {
    return (
      <div className="grid gap-4">
        {projects.map((project) => (
          <ProjectWindow
            key={project.id}
            project={project}
            skills={skills}
            position={{ x: 0, y: 0 }}
            zIndex={1}
            onFocus={() => {}}
            draggable={false}
          />
        ))}
      </div>
    );
  }

  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-6 text-sm text-ink-muted">
        <p>{t.projects.dragHint}</p>

        <button
          type="button"
          onClick={organize}
          className="link-underline inline-flex shrink-0 items-center gap-2 transition-colors hover:text-ink"
        >
          <LayoutGrid className="size-4" aria-hidden="true" />
          {t.projects.organize}
        </button>
      </div>

      <div
        ref={containerRef}
        style={{ minHeight: layout.contentHeight }}
        className="relative w-full"
      >
        {isContainerMeasured && projects.map((project) => {
          const position = layout.positions[project.id] ?? { x: 0, y: 0 };
          const height = heights[project.id] ?? estimateHeight(project);

          return (
            <ProjectWindow
              key={`${project.id}-${layoutKey}-${columnCount}`}
              project={project}
              skills={skills}
              dragBounds={{
                top: -position.y,
                left: -position.x,
                right: containerWidth - windowWidth - position.x,
                bottom: layout.contentHeight - height - position.y,
              }}
              position={position}
              width={windowWidth}
              zIndex={zOrder.indexOf(project.id) + 1}
              onFocus={() => bringToFront(project.id)}
              onMeasure={(measured) => measure(project.id, measured)}
              draggable
            />
          );
        })}
      </div>
    </div>
  );
}
