// Rodapé: linha única com copyright; nota opcional editável no painel.

import type { SiteContent } from '../../types';
import { useI18n } from '@/shared/i18n/i18n-provider';

export function Footer({ content }: { content: SiteContent }) {
  const { pick } = useI18n();
  const year = new Date().getFullYear();
  const note = pick(content['footer.note']);

  return (
    <footer className="border-t border-rule py-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 text-sm text-ink-muted md:px-8">
        <p>© {year} Gabriel Henrique</p>
        {note && <p>{note}</p>}
      </div>
    </footer>
  );
}
