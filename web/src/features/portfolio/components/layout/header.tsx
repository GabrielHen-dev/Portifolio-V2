// Cabeçalho fixo: navegação numerada, progresso de leitura, tema e idioma.

import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useI18n } from '@/shared/i18n/i18n-provider';
import { useReducedMotion } from '@/shared/hooks/use-reduced-motion';
import { useTheme } from '@/shared/theme/theme-provider';
import { useThemeRevealToggle } from '@/shared/theme/use-theme-reveal-toggle';
import { ReadingProgress } from '@/shared/ui/telemetry';
import { cn } from '@/shared/lib/cn';

const SECTIONS = ['home', 'about', 'skills', 'experience', 'projects', 'contact'] as const;
const NAV_SECTIONS = SECTIONS.slice(1);
const MOBILE_MENU_ID = 'mobile-menu';

export function Header() {
  const { t, locale, toggle: toggleLocale } = useI18n();
  const { theme } = useTheme();
  const toggleTheme = useThemeRevealToggle();
  const reduced = useReducedMotion();

  const { scrollY } = useScroll();

  const chromeOpacity = useTransform(scrollY, [0, 80], [0, 1]);

  const [active, setActive] = useState<string>('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );

    for (const id of SECTIONS) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnEscape = (event: KeyboardEvent): void => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };

    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  const sectionLabel = (id: (typeof NAV_SECTIONS)[number]): string => t.nav[id];
  const sectionNumber = (index: number): string => String(index + 1).padStart(2, '0');

  return (
    <header className="fixed inset-x-0 top-0 z-50">

      <motion.div
        aria-hidden="true"
        className="absolute inset-0 border-b border-rule bg-canvas/85 backdrop-blur-sm"
        style={{ opacity: menuOpen ? 1 : chromeOpacity }}
      />

      <nav className="relative" aria-label={t.nav.label}>
        <div className="relative">
          <ReadingProgress />
          <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-5 md:px-8">
            <a href="#home" className="font-mono text-sm font-semibold tracking-tight">
              GabrielHen<span className="text-accent">_dev</span>
            </a>

            <ul className="ml-auto hidden items-center gap-6 md:flex">
              {NAV_SECTIONS.map((id, index) => {
                const isActive = active === id;

                return (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={cn(
                        'group relative flex items-baseline gap-1.5 py-1 text-sm transition-colors',
                        isActive ? 'text-ink' : 'text-ink-muted hover:text-ink',
                      )}
                    >
                      <span className="font-mono text-[0.6875rem] tabular text-ink-muted/70">
                        {sectionNumber(index)}
                      </span>
                      {sectionLabel(id)}

                      {isActive && (
                        <motion.span
                          layoutId="nav-underline"
                          className="absolute inset-x-0 -bottom-0.5 h-px bg-accent"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="ml-auto flex items-center gap-4 md:ml-8">
              <button
                type="button"
                onClick={toggleLocale}
                aria-label={t.lang.switchTo}
                title={t.lang.switchTo}
                className="font-mono text-xs uppercase tracking-widest text-ink-muted transition-colors hover:text-ink"
              >
                {locale === 'pt' ? 'PT' : 'EN'}
              </button>

              <span aria-hidden="true" className="h-4 w-px bg-rule" />

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? t.theme.toLight : t.theme.toDark}
                title={theme === 'dark' ? t.theme.toLight : t.theme.toDark}
                className="text-ink-muted transition-colors hover:text-ink"
              >
                {theme === 'dark' ? (
                  <Sun className="size-4" aria-hidden="true" />
                ) : (
                  <Moon className="size-4" aria-hidden="true" />
                )}
              </button>

              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                aria-expanded={menuOpen}
                aria-controls={MOBILE_MENU_ID}
                aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
                className="-mr-2 grid size-10 place-items-center text-ink-muted transition-colors hover:text-ink md:hidden"
              >
                {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.ul
              id={MOBILE_MENU_ID}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: reduced ? 0 : 0.2, ease: [0.25, 1, 0.5, 1] }}
              className="relative border-b border-rule bg-canvas px-5 pb-4 md:hidden"
            >
              {NAV_SECTIONS.map((id, index) => {
                const isActive = active === id;

                return (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      onClick={() => setMenuOpen(false)}
                      aria-current={isActive ? 'true' : undefined}
                      className={cn(
                        'flex items-baseline gap-3 border-t border-rule py-3.5 text-base transition-colors',
                        isActive ? 'text-ink' : 'text-ink-muted hover:text-ink',
                      )}
                    >
                      <span className="font-mono text-xs tabular text-ink-muted/70">{sectionNumber(index)}</span>
                      {sectionLabel(id)}
                      {isActive && <span aria-hidden="true" className="ml-auto size-1.5 self-center rounded-full bg-accent" />}
                    </a>
                  </li>
                );
              })}
            </motion.ul>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
