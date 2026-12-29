import { FormEvent, useState } from 'react';
import { Check, Copy, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { getLinkEntry } from '../data/links';

interface FormValues {
  name: string;
  email: string;
  projectType: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const PROJECT_TYPES = [
  'Application web sur mesure (SaaS / Métier)',
  'Site corporate ou e-commerce',
  'API REST / Intégration back-end',
  'Maintenance ou optimisation',
  'Opportunité de poste / Freelance',
];

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    projectType: PROJECT_TYPES[0],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const githubLink = getLinkEntry('github');

  const handleCopy = async (field: 'email' | 'phone', value: string) => {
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
    setCopiedField(field);
    window.setTimeout(() => setCopiedField(null), 2200);
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim()) {
      next.name = 'Veuillez renseigner votre nom.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(values.email.trim())) {
      next.email = 'Veuillez saisir une adresse e-mail valide.';
    }
    if (values.message.trim().length < 15) {
      next.message = 'Veuillez préciser votre besoin (au moins 15 caractères).';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setSubmitted(true);
  };

  const buildMailtoHref = () => {
    const subject = `[Portfolio] ${values.projectType} — ${values.name.trim()}`;
    const body = `${values.message.trim()}\n\n—\n${values.name.trim()}\n${values.email.trim()}\nType de projet : ${values.projectType}`;
    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section
      id="contact"
      className="bg-slate-50 dark:bg-slate-900/50 py-20 lg:py-24 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-12">
          <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Contact
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Échangeons sur votre projet web, une mission de conseil ou une opportunité Full Stack.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Coordonnées directes */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg divide-y divide-slate-200 dark:divide-slate-800">
              {/* Email */}
              <div className="p-5 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mb-1">
                    <Mail className="w-3.5 h-3.5" />
                    <span>E-mail</span>
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-mono text-sm font-medium text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors break-all"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('email', PROFILE.email)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md hover:border-blue-600 dark:hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                      <span className="text-blue-600 dark:text-blue-400">Copié</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copier</span>
                    </>
                  )}
                </button>
              </div>

              {/* Téléphone / WhatsApp */}
              <div className="p-5 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mb-1">
                    <Phone className="w-3.5 h-3.5" />
                    <span>Téléphone / WhatsApp</span>
                  </p>
                  <a
                    href={PROFILE.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono tabular-nums text-sm font-medium text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    {PROFILE.phoneDisplay}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', PROFILE.phoneDisplay)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md hover:border-blue-600 dark:hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                      <span className="text-blue-600 dark:text-blue-400">Copié</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copier</span>
                    </>
                  )}
                </button>
              </div>

              {/* Localisation */}
              <div className="p-5">
                <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mb-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Localisation</span>
                </p>
                <p className="text-sm font-medium text-slate-900 dark:text-white">
                  {PROFILE.location}
                </p>
              </div>

              {/* GitHub */}
              {githubLink.status === 'active' && githubLink.url && (
                <div className="p-5">
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                    GitHub
                  </p>
                  <a
                    href={githubLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline underline-offset-4"
                  >
                    <span>github.com/allaby</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Formulaire interactif */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-6">
              Envoyer un message
            </h3>

            {submitted ? (
              <div className="space-y-5 py-4">
                <div className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold text-sm">
                  <Check className="w-4 h-4" />
                  <span>Votre message est prêt</span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                  Les informations saisies ont été validées. Ouvrez votre messagerie ci-dessous pour transmettre le message directement à <span className="font-mono">{PROFILE.email}</span>.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Ouvrir dans ma messagerie</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md hover:border-slate-500 transition-colors cursor-pointer"
                  >
                    Modifier le message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                    >
                      Nom *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={values.name}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Votre nom complet"
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full px-3.5 py-2.5 text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-950 border rounded-md transition-colors placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-blue-600 ${
                        errors.name
                          ? 'border-red-600'
                          : 'border-slate-300 dark:border-slate-700'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-red-700 dark:text-red-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={values.email}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="vous@entreprise.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full px-3.5 py-2.5 text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-950 border rounded-md transition-colors placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-blue-600 ${
                        errors.email
                          ? 'border-red-600'
                          : 'border-slate-300 dark:border-slate-700'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-red-700 dark:text-red-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-type"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                  >
                    Type de projet
                  </label>
                  <select
                    id="contact-type"
                    value={values.projectType}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, projectType: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md transition-colors focus:outline-none focus:border-blue-600"
                  >
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={values.message}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Décrivez brièvement votre besoin, le contexte et l'échéance souhaitée."
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full px-3.5 py-2.5 text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-950 border rounded-md transition-colors placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-blue-600 resize-y ${
                      errors.message
                        ? 'border-red-600'
                        : 'border-slate-300 dark:border-slate-700'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-red-700 dark:text-red-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors cursor-pointer"
                  >
                    Préparer le message
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
