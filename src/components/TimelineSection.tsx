import { useState } from 'react';
import { ChevronDown, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/profile';
import { getCopy } from '../data/i18n';
import { Locale } from '../types/portfolio';

interface TimelineSectionProps {
  locale: Locale;
}

export function TimelineSection({ locale }: TimelineSectionProps) {
  const [expandedId, setExpandedId] = useState<string>(EXPERIENCES[0].id);
  const t = getCopy(locale);

  const toggleItem = (id: string) => {
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="experiences"
      className="bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 py-20 lg:py-24 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-12">
          <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            {t.experiences.title}
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {t.experiences.lead}
          </p>
        </div>

        <ol className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
          {EXPERIENCES.map((exp, idx) => {
            const isOpen = expandedId === exp.id;
            const localized = t.experiences.items[exp.id];
            const role = localized?.role ?? exp.role;
            const period = localized?.period ?? exp.period;
            const summary = localized?.summary ?? exp.summary;
            const details = localized?.details ?? exp.details;

            return (
              <li key={exp.id} className="transition-colors">
                <button
                  type="button"
                  onClick={() => toggleItem(exp.id)}
                  aria-expanded={isOpen}
                  className="w-full text-left py-7 lg:py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start cursor-pointer group"
                >
                  {/* Période */}
                  <div className="lg:col-span-3">
                    <p className="font-mono tabular-nums text-sm font-medium text-blue-600 dark:text-blue-400">
                      {period}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </p>
                  </div>

                  {/* Poste & organisation */}
                  <div className="lg:col-span-4">
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {role}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-slate-700 dark:text-slate-300 flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span>{exp.organization}</span>
                      {exp.location && (
                        <>
                          <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                            ·
                          </span>
                          <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                            <MapPin className="w-3.5 h-3.5" />
                            {exp.location}
                          </span>
                        </>
                      )}
                    </p>
                  </div>

                  {/* Résumé & icône d'ouverture */}
                  <div className="lg:col-span-5 flex items-start justify-between gap-4">
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {summary}
                    </p>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 dark:text-slate-500 shrink-0 mt-0.5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-blue-600 dark:text-blue-400' : ''
                      }`}
                    />
                  </div>
                </button>

                {isOpen && (
                  <div className="pb-8 lg:pl-[calc(25%+1.5rem)] space-y-4">
                    <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
                      {details.map((detail) => (
                        <li key={detail} className="leading-relaxed">
                          {detail}
                        </li>
                      ))}
                    </ul>
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      {exp.stack.join(' · ')}
                    </p>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
