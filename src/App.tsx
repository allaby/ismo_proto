import { useCallback, useEffect, useState } from 'react';
import { Locale, ProjectItem } from './types/portfolio';
import { PROJECTS } from './data/projects';
import { getCopy } from './data/i18n';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { TimelineSection } from './components/TimelineSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectModal } from './components/ProjectModal';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

const THEME_STORAGE_KEY = 'portfolio-theme';
const LOCALE_STORAGE_KEY = 'portfolio-locale';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
  });
  const [locale, setLocale] = useState<Locale>(() => {
    if (typeof window === 'undefined') return 'fr';
    return window.localStorage.getItem(LOCALE_STORAGE_KEY) === 'en' ? 'en' : 'fr';
  });
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      window.localStorage.setItem(THEME_STORAGE_KEY, 'dark');
    } else {
      root.classList.remove('dark');
      window.localStorage.setItem(THEME_STORAGE_KEY, 'light');
    }
  }, [darkMode]);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = getCopy(locale).pageTitle;
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  }, [locale]);

  const handleNavigateModal = useCallback(
    (direction: 'prev' | 'next') => {
      if (!selectedProject) return;
      const currentIdx = PROJECTS.findIndex((p) => p.id === selectedProject.id);
      if (currentIdx === -1) return;
      const nextIdx =
        direction === 'next'
          ? (currentIdx + 1) % PROJECTS.length
          : (currentIdx - 1 + PROJECTS.length) % PROJECTS.length;
      setSelectedProject(PROJECTS[nextIdx]);
    },
    [selectedProject],
  );

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <Header
        locale={locale}
        onLocaleChange={setLocale}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
      />

      <main className="flex-1">
        <Hero locale={locale} />
        <AboutSection locale={locale} />
        <SkillsSection locale={locale} />
        <TimelineSection locale={locale} />
        <ProjectsSection
          locale={locale}
          onSelectProject={(project) => setSelectedProject(project)}
        />
        <ContactSection locale={locale} />
      </main>

      <Footer locale={locale} />

      <ProjectModal
        locale={locale}
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNavigate={handleNavigateModal}
      />
    </div>
  );
}
