import { useCallback, type MouseEvent } from 'react';
import { flushSync } from 'react-dom';
import { useReducedMotion } from '@/shared/hooks/use-reduced-motion';
import { useTheme } from './theme-provider';

const REVEAL_DURATION_MS = 560;
const REVEAL_EASING = 'cubic-bezier(0.25, 1, 0.5, 1)';

export function useThemeRevealToggle(): (event: MouseEvent<HTMLElement>) => void {
  const { toggle } = useTheme();
  const reduced = useReducedMotion();

  return useCallback(
    (event: MouseEvent<HTMLElement>) => {
      if (reduced || typeof document.startViewTransition !== 'function') {
        toggle();
        return;
      }

      const rect = event.currentTarget.getBoundingClientRect();
      const originX = rect.left + rect.width / 2;
      const originY = rect.top + rect.height / 2;
      const radius = Math.hypot(
        Math.max(originX, window.innerWidth - originX),
        Math.max(originY, window.innerHeight - originY),
      );

      const transition = document.startViewTransition(() => {
        flushSync(toggle);
      });

      void transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${originX}px ${originY}px)`,
              `circle(${radius}px at ${originX}px ${originY}px)`,
            ],
          },
          { duration: REVEAL_DURATION_MS, easing: REVEAL_EASING, pseudoElement: '::view-transition-new(root)' },
        );
      });
    },
    [reduced, toggle],
  );
}
