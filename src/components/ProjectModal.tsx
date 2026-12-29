import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Lock,
  Mail,
  X,
} from 'lucide-react';
import { Locale, ProjectItem } from '../types/portfolio';
import { getLinkEntry } from '../data/links';
import { getCopy } from '../data/i18n';
import { ProjectCover } from './ProjectCover';

interface ProjectModalProps {
  locale: Locale;
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export function ProjectModal({
  locale,
  project,
  onClose,
  onNavigate,
}: ProjectModalProps) {
  const [copied, setCopied] = useState(false);
  const t = getCopy(locale);

  useEffect(() => {
    setCopied(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onNavigate('prev');
      if (event.key === 'ArrowRight') onNavigate('next');
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, onNavigate]);

  if (!project) return null;

  const link = getLinkEntry(project.linkId);
  const isActiveLink = link.status === 'active' && Boolean(link.url);
  const localized = t.projects.items[project.id];
  const organization = localized?.organization ?? project.organization;
  const summary = localized?.summary ?? project.summary;
  const technicalScope = localized?.technicalScope ?? project.technicalScope;
  const linkNote = localized?.linkNote ?? link.note;

  const handleCopyDomain = async () => {
    try {
      await navigator.clipboard.writeText(link.domain);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = link.domain;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Barre haute */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xs border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 truncate">
            <span className="font-mono tabular-nums text-slate-400 dark:text-slate-500">
              {project.index}
            </span>
            <span aria-hidden="true">·</span>
            <span>{t.projects.tabs[project.category]}</span>
            {organization && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-slate-700 dark:text-slate-200">
                  {organization}
                </span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.projects.modal.close}
            className="inline-flex items-center justify-center w-9 h-9 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <ProjectCover
          project={project}
          className="aspect-[16/9] w-full border-b border-slate-200 dark:border-slate-800"
        />

        <div className="p-6 sm:p-8 space-y-7">
          <div>
            <h2
              id="project-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white"
            >
              {project.title}
            </h2>
            <p className="mt-2.5 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {summary}
            </p>
          </div>

          {/* Périmètre technique */}
          <div>
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-3">
              {t.projects.modal.technicalSummary}
            </h3>
            <ul className="space-y-2.5">
              {technicalScope.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                >
                  <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Stack */}
          <div>
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-2">
              {t.projects.modal.techStack}
            </h3>
            <p className="font-mono text-sm text-slate-800 dark:text-slate-200">
              {project.stack.join(' · ')}
            </p>
          </div>

          {/* Statut du lien */}
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-100">
                {isActiveLink ? (
                  <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                ) : (
                  <Lock className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                )}
                <span>{t.projects.modal.statusLabels[link.status]}</span>
              </span>
              {link.lastChecked && (
                <span className="font-mono tabular-nums text-xs text-slate-500 dark:text-slate-400">
                  {link.httpCode ? `HTTP ${link.httpCode} · ` : ''}
                  {t.projects.modal.checkedOn} {link.lastChecked}
                </span>
              )}
            </div>
            {linkNote && (
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {linkNote}
              </p>
            )}
            <p className="font-mono text-xs text-slate-500 dark:text-slate-400 break-all">
              {link.url && isActiveLink ? link.url : link.domain}
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {isActiveLink && link.url ? (
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors"
              >
                <span>{t.projects.modal.visitSite}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            ) : (
              <>
                {link.status !== 'internal' && (
                  <button
                    type="button"
                    onClick={handleCopyDomain}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md hover:border-blue-600 dark:hover:border-blue-400 transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                        <span>{t.projects.domainCopied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>{t.projects.copyDomain}</span>
                      </>
                    )}
                  </button>
                )}
                <a
                  href="#contact"
                  onClick={onClose}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>{t.projects.modal.contactProject}</span>
                </a>
              </>
            )}
          </div>
        </div>

        {/* Navigation précédent / suivant */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 bg-slate-50 dark:bg-slate-950/60 border-t border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={() => onNavigate('prev')}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.projects.modal.prevProject}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('next')}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
          >
            <span>{t.projects.modal.nextProject}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
