import { useMemo, useState } from 'react';
import { ArrowUpRight, Check, Copy, ExternalLink, Lock } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { getLinkEntry } from '../data/links';
import { ProjectCategory, ProjectItem } from '../types/portfolio';
import { ProjectCover } from './ProjectCover';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORY_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'Tous' },
  { id: 'saas-business', label: 'SaaS / Métier' },
  { id: 'corporate-ecommerce', label: 'Corporate / E-commerce' },
  { id: 'other', label: 'Autres projets' },
];

const CATEGORY_LABELS: Record<Exclude<ProjectCategory, 'all'>, string> = {
  'saas-business': 'SaaS / Métier',
  'corporate-ecommerce': 'Corporate / E-commerce',
  other: 'Autres projets',
};

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const handleCopyDomain = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section
      id="projets"
      className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800 py-20 lg:py-24 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Projets &amp; Références
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Applications métier sur mesure, portails corporate, e-commerce et plateformes web livrés ou maintenus.
            </p>
          </div>
          <p className="text-sm font-mono tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
            {filteredProjects.length}{' '}
            {filteredProjects.length <= 1 ? 'référence affichée' : 'références affichées'}
          </p>
        </div>

        {/* Filtres par catégorie */}
        <div
          role="tablist"
          aria-label="Filtrer les projets par catégorie"
          className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg mb-10 w-fit max-w-full"
        >
          {CATEGORY_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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

        {/* Grille */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            const link = getLinkEntry(project.linkId);
            const isActiveLink = link.status === 'active' && Boolean(link.url);

            return (
              <article
                key={project.id}
                className="group flex flex-col bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden transition-colors duration-200 hover:border-blue-400 dark:hover:border-blue-600"
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="w-full text-left cursor-pointer focus-visible:outline-offset-[-2px]"
                >
                  <ProjectCover
                    project={project}
                    className="aspect-[4/3] w-full border-b border-slate-200 dark:border-slate-800"
                  />
                </button>

                <div className="flex flex-col flex-1 p-6">
                  {/* Métadonnées sobrement typographiées */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400 mb-3">
                    <span className="font-mono tabular-nums text-slate-400 dark:text-slate-500">
                      {project.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{CATEGORY_LABELS[project.category]}</span>
                    {!isActiveLink && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 font-medium text-slate-600 dark:text-slate-300">
                          <Lock className="w-3 h-3" />
                          <span>Archivé / Accès restreint</span>
                        </span>
                      </>
                    )}
                    {isActiveLink && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-blue-600 dark:text-blue-400">
                          En ligne
                        </span>
                      </>
                    )}
                  </div>

                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-left cursor-pointer"
                    >
                      {project.title}
                    </button>
                  </h3>

                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-1">
                    {project.shortDescription}
                  </p>

                  <p className="mt-4 text-xs font-mono text-slate-500 dark:text-slate-400 truncate">
                    {project.stack.slice(0, 3).join(' · ')}
                  </p>

                  {/* Actions respectant l'intégrité des liens */}
                  <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
                    >
                      <span>Voir le résumé technique</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    {isActiveLink && link.url ? (
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap"
                      >
                        <span>Visiter</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : link.status !== 'internal' ? (
                      <button
                        type="button"
                        onClick={() => handleCopyDomain(project.id, link.domain)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap cursor-pointer"
                      >
                        {copiedId === project.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                            <span className="text-blue-600 dark:text-blue-400">Copié</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copier le domaine</span>
                          </>
                        )}
                      </button>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Note discrète sur l'intégrité des liens */}
        <p className="mt-8 text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-3xl">
          Note : certains projets clients ou applications internes sont en accès restreint ou archivés. Les liens vérifiés actifs pointent directement vers les sites en ligne ; les autres références sont affichées sans lien cassé avec possibilité de copier le domaine ou de consulter le résumé technique.
        </p>
      </div>
    </section>
  );
}
