import { useState } from 'react';
import { ArrowDownRight, ExternalLink } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { HERO_IMAGE } from '../data/projects';
import { getLinkEntry } from '../data/links';
import { getCopy } from '../data/i18n';
import { Locale } from '../types/portfolio';

interface HeroProps {
  locale: Locale;
}

export function Hero({ locale }: HeroProps) {
  const [imageError, setImageError] = useState(false);
  const githubLink = getLinkEntry('github');
  const t = getCopy(locale);

  return (
    <section
      id="accueil"
      className="bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-12 pb-12 lg:pt-20 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Colonne éditoriale */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-4">
                {t.hero.role} · {t.hero.stats.locationValue}
              </p>

              <h1 className="font-display font-bold tracking-tight text-slate-900 dark:text-white leading-[1.06] text-[clamp(2.25rem,4.6vw,3.9rem)] max-w-2xl">
                {PROFILE.fullName}
              </h1>

              <p className="mt-6 text-base lg:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-[60ch]">
                {t.hero.hook}
              </p>

              {/* Badges clés sobres */}
              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                {PROFILE.heroBadges.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center px-3 py-1 text-xs font-mono font-medium text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#projets"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-700 dark:hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t.hero.viewProjects}</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              {githubLink.status === 'active' && githubLink.url && (
                <a
                  href={githubLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md hover:border-blue-600 dark:hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>GitHub</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Visuel éditorial pleine hauteur */}
          <div className="lg:col-span-5 relative min-h-[260px] sm:min-h-[340px] lg:min-h-0 rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            {!imageError ? (
              <img
                src={HERO_IMAGE}
                alt={t.hero.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover lg:absolute lg:inset-0"
              />
            ) : (
              <div className="w-full h-full min-h-[260px] flex flex-col justify-end p-8 bg-gradient-to-br from-slate-100 via-white to-blue-50 dark:from-slate-900 dark:via-slate-950 dark:to-blue-950/40">
                <p className="font-mono text-xs text-blue-600 dark:text-blue-400 mb-2">
                  {t.hero.stats.locationValue}
                </p>
                <p className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {PROFILE.fullName}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Bandeau de synthèse pleine largeur */}
        <div className="mt-14 pt-6 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t.hero.stats.experienceLabel}
            </p>
            <p className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white tabular-nums">
              {t.hero.stats.experienceValue}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t.hero.stats.locationLabel}
            </p>
            <p className="mt-1 font-medium text-slate-900 dark:text-white">
              {t.hero.stats.locationValue}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t.hero.stats.languagesLabel}
            </p>
            <p className="mt-1 font-medium text-slate-900 dark:text-white">
              {t.hero.stats.languagesValue}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t.hero.stats.specialtyLabel}
            </p>
            <p className="mt-1 font-medium text-slate-900 dark:text-white">
              {t.hero.stats.specialtyValue}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
