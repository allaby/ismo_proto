import { useState } from 'react';
import { SKILL_CATEGORIES } from '../data/profile';
import { SkillCategoryId } from '../types/portfolio';

const FILTER_TABS: { id: SkillCategoryId; label: string }[] = [
  { id: 'all', label: 'Toutes' },
  { id: 'frontend', label: 'Front-end & UI' },
  { id: 'backend', label: 'Back-end & CMS' },
  { id: 'js-frameworks', label: 'JS / TS & Frameworks' },
  { id: 'databases', label: 'Bases de données' },
  { id: 'tools', label: 'Outils' },
];

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<SkillCategoryId>('all');

  const visibleCategories =
    activeCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeCategory);

  return (
    <section
      id="competences"
      className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800 py-20 lg:py-24 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-10">
          <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Compétences
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Technologies, frameworks, bases de données et outils maîtrisés au quotidien sur des applications en production.
          </p>
        </div>

        {/* Filtres par catégorie */}
        <div
          role="tablist"
          aria-label="Filtrer les compétences par catégorie"
          className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg mb-10 w-fit max-w-full"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCategories.map((category) => (
            <article
              key={category.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6 transition-colors hover:border-blue-300 dark:hover:border-blue-700"
            >
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white pb-3 mb-4 border-b border-slate-100 dark:border-slate-800">
                {category.title}
              </h3>
              <ul className="space-y-3">
                {category.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-baseline justify-between gap-4"
                  >
                    <span className="text-sm font-medium text-slate-800 dark:text-slate-100">
                      {item.name}
                    </span>
                    {item.level && (
                      <span
                        className={`font-mono text-xs whitespace-nowrap shrink-0 ${
                          item.level === 'avancé'
                            ? 'text-blue-600 dark:text-blue-400 font-medium'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {item.level}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
