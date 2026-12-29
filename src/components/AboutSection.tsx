import { PROFILE } from '../data/profile';

export function AboutSection() {
  return (
    <section
      id="a-propos"
      className="bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 py-20 lg:py-24 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Présentation */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              À propos
            </h2>
            <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-[56ch]">
              {PROFILE.aboutText}
            </p>
          </div>

          {/* Formation, Langues, Localisation */}
          <div className="lg:col-span-7 divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
            <div className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3">
              <h3 className="sm:col-span-4 text-sm font-semibold text-slate-900 dark:text-white">
                Formation
              </h3>
              <div className="sm:col-span-8">
                <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-white">
                  {PROFILE.education.degree}
                </p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {PROFILE.education.institution} ·{' '}
                  <span className="font-mono tabular-nums">
                    {PROFILE.education.period}
                  </span>
                </p>
              </div>
            </div>

            <div className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3">
              <h3 className="sm:col-span-4 text-sm font-semibold text-slate-900 dark:text-white">
                Langues
              </h3>
              <p className="sm:col-span-8 text-sm text-slate-600 dark:text-slate-300">
                {PROFILE.languages.join(' · ')}
              </p>
            </div>

            <div className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3">
              <h3 className="sm:col-span-4 text-sm font-semibold text-slate-900 dark:text-white">
                Localisation
              </h3>
              <p className="sm:col-span-8 text-sm text-slate-600 dark:text-slate-300">
                {PROFILE.location}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
