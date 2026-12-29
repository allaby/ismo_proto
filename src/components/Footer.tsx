import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { getLinkEntry } from '../data/links';
import { getCopy } from '../data/i18n';
import { Locale } from '../types/portfolio';

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const year = new Date().getFullYear();
  const githubLink = getLinkEntry('github');
  const t = getCopy(locale);

  return (
    <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 py-8 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500 dark:text-slate-400">
        <p>
          <span className="font-mono tabular-nums">© {year}</span>{' '}
          <span className="font-medium text-slate-800 dark:text-slate-200">
            {PROFILE.fullName}
          </span>
          {' · '}
          {t.hero.stats.locationValue}
        </p>

        <div className="flex items-center gap-6">
          {githubLink.status === 'active' && githubLink.url && (
            <a
              href={githubLink.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              GitHub
            </a>
          )}
          <a
            href="#accueil"
            className="inline-flex items-center gap-1 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
