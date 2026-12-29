import { ExperienceItem, SkillCategory } from '../types/portfolio';

export const PROFILE = {
  fullName: 'Ismaël Adéchina IDRISS',
  shortName: 'Ismaël A. IDRISS',
  role: "Développeur Web Full Stack (5+ ans d'expérience)",
  location: 'Cotonou, Bénin',
  phoneDisplay: '+229 01 67 75 60 42',
  phoneHref: 'tel:+2290167756042',
  whatsappHref: 'https://wa.me/2290167756042',
  email: 'ismaeltell94em@gmail.com',
  githubUrl: 'https://github.com/allaby',
  languages: ['Français', 'Anglais'],
  heroHook:
    "Développeur web Full Stack autonome avec plus de 5 ans d'expérience, spécialisé dans la conception, le développement et le déploiement d'applications web robustes et performantes, avec une solide maîtrise de MySQL.",
  heroBadges: ['CodeIgniter', 'React/Next.js', 'MySQL', 'WordPress'],
  education: {
    degree: 'Licence Professionnelle en Système Informatique et Logiciel',
    institution: 'Institut Universitaire "LES COURS SONOU"',
    period: '2018 – 2019',
  },
  aboutText:
    "Basé à Cotonou au Bénin, j'interviens sur l'ensemble du cycle de vie d'une application web : architecture back-end PHP/Node.js, modélisation de bases de données relationnelles et NoSQL, intégration front-end responsive, conception d'API REST et déploiement. Mon objectif est de livrer des outils clairs, maintenables et durables, adaptés aux besoins concrets des équipes et des utilisateurs finaux.",
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Front-end & UI',
    items: [
      { name: 'HTML' },
      { name: 'CSS' },
      { name: 'Bootstrap' },
      { name: 'Tailwind CSS' },
      { name: 'jQuery' },
    ],
  },
  {
    id: 'backend',
    title: 'Back-end & CMS',
    items: [
      { name: 'PHP (POO)' },
      { name: 'CodeIgniter', level: 'avancé' },
      { name: 'WordPress', level: 'avancé' },
      { name: 'Node.js', level: 'intermédiaire' },
      { name: 'Laravel', level: 'débutant' },
    ],
  },
  {
    id: 'js-frameworks',
    title: 'JS / TS & Frameworks',
    items: [
      { name: 'JavaScript' },
      { name: 'TypeScript' },
      { name: 'React JS / Next.js', level: 'intermédiaire' },
    ],
  },
  {
    id: 'databases',
    title: 'Bases de données',
    items: [
      { name: 'MySQL / SQL', level: 'avancé' },
      { name: 'PostgreSQL', level: 'intermédiaire' },
      { name: 'MongoDB', level: 'intermédiaire' },
    ],
  },
  {
    id: 'tools',
    title: 'Outils',
    items: [
      { name: 'GitHub' },
      { name: 'Figma' },
      { name: 'VS Code' },
      { name: 'Webpack' },
      { name: 'SVN Tortoise' },
      { name: 'Jasper Report' },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'teo-group',
    role: 'Développeur Web Full Stack (Consultant)',
    organization: 'TEO Group',
    location: 'Cotonou',
    period: 'Mars 2024 – Juin 2025',
    summary:
      'Applications sur mesure (PHP POO, jQuery, Bootstrap), API REST, optimisation front-end et déploiement SVN Tortoise.',
    details: [
      'Conception et évolution d’applications web métier sur mesure.',
      'Développement et intégration d’API REST entre services.',
      'Optimisation des interfaces front-end pour la rapidité et la lisibilité.',
      'Gestion des versions et déploiements via SVN Tortoise.',
    ],
    stack: ['PHP POO', 'jQuery', 'Bootstrap', 'API REST', 'MySQL', 'SVN Tortoise'],
  },
  {
    id: 'jis-computing',
    role: 'Développeur Web Full Stack',
    organization: 'JIS Computing',
    location: 'Cotonou',
    period: 'Avril 2021 – Février 2024',
    summary:
      'Applications sur mesure (PHP POO, jQuery, Bootstrap), API REST, optimisation front-end et déploiement SVN Tortoise.',
    details: [
      'Développement d’applications métier complètes (prospection, RH, stockage biomédical).',
      'Création et maintenance d’API REST sécurisées.',
      'Optimisation front-end responsive sous jQuery et Bootstrap.',
      'Suivi de code et déploiements continus avec SVN Tortoise.',
    ],
    stack: ['PHP POO', 'jQuery', 'Bootstrap', 'API REST', 'MySQL', 'SVN Tortoise'],
  },
  {
    id: 'qualitat-group',
    role: 'Développeur Web Full Stack',
    organization: 'Qualitat Group',
    period: 'Déc. 2020 – Mars 2021',
    summary: 'Développement et intégration de sites responsive multi-écrans.',
    details: [
      'Création et maintenance de portails web adaptatifs (desktop, tablette, mobile).',
      'Intégration soignée des maquettes et optimisation de l’affichage multi-écrans.',
    ],
    stack: ['HTML', 'CSS', 'Bootstrap', 'PHP', 'MySQL'],
  },
  {
    id: 'mica',
    role: 'Stage Maintenance Informatique',
    organization: "Ministère de l'Industrie, du Commerce et de l'Artisanat",
    period: 'Avril – Juin 2019',
    summary: 'Maintenance informatique et assistance technique au sein du ministère.',
    details: [
      'Diagnostic et maintenance préventive/corrective des postes de travail.',
      'Support technique aux utilisateurs et accompagnement logiciel.',
    ],
    stack: ['Maintenance', 'Systèmes', 'Support technique'],
  },
  {
    id: 'emmac-corporation',
    role: 'Stage Développeur Web',
    organization: 'EMMAC Corporation',
    period: 'Août – Oct. 2017',
    summary: 'Sites vitrines / e-commerce WordPress & SEO.',
    details: [
      'Création et administration de sites vitrines et e-commerce sous WordPress.',
      'Mise en place des bonnes pratiques de référencement naturel (SEO).',
    ],
    stack: ['WordPress', 'SEO', 'HTML', 'CSS'],
  },
];
