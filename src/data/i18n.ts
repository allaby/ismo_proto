import { Locale, ProjectCategory, SkillCategoryId, LinkStatus } from '../types/portfolio';

export const UI_COPY = {
  fr: {
    pageTitle: 'Ismaël Adéchina IDRISS — Développeur Web Full Stack',
    nav: {
      about: 'À propos',
      skills: 'Compétences',
      experiences: 'Expériences',
      projects: 'Projets',
      contact: 'Contact',
      cta: 'Me contacter',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      lightMode: 'Mode clair',
      darkMode: 'Mode sombre',
      lightAria: 'Activer le mode clair',
      darkAria: 'Activer le mode sombre',
    },
    hero: {
      role: "Développeur Web Full Stack (5+ ans d'expérience)",
      hook: "Développeur web Full Stack autonome avec plus de 5 ans d'expérience, spécialisé dans la conception, le développement et le déploiement d'applications web robustes et performantes, avec une solide maîtrise de MySQL.",
      viewProjects: 'Voir les projets',
      imageAlt: 'Poste de travail minimaliste de développement web en lumière naturelle',
      stats: {
        experienceLabel: 'Expérience',
        experienceValue: '5+ ans',
        locationLabel: 'Localisation',
        locationValue: 'Cotonou, Bénin',
        languagesLabel: 'Langues',
        languagesValue: 'Français, Anglais',
        specialtyLabel: 'Spécialité',
        specialtyValue: 'Applications web & MySQL',
      },
    },
    about: {
      title: 'À propos',
      text: "Basé à Cotonou au Bénin, j'interviens sur l'ensemble du cycle de vie d'une application web : architecture back-end PHP/Node.js, modélisation de bases de données relationnelles et NoSQL, intégration front-end responsive, conception d'API REST et déploiement. Mon objectif est de livrer des outils clairs, maintenables et durables, adaptés aux besoins concrets des équipes et des utilisateurs finaux.",
      educationLabel: 'Formation',
      degree: 'Licence Professionnelle en Système Informatique et Logiciel',
      institution: 'Institut Universitaire "LES COURS SONOU"',
      languagesLabel: 'Langues',
      languagesValue: 'Français · Anglais',
      locationLabel: 'Localisation',
    },
    skills: {
      title: 'Compétences',
      lead: 'Technologies, frameworks, bases de données et outils maîtrisés au quotidien sur des applications en production.',
      tabs: {
        all: 'Toutes',
        frontend: 'Front-end & UI',
        backend: 'Back-end & CMS',
        'js-frameworks': 'JS / TS & Frameworks',
        databases: 'Bases de données',
        tools: 'Outils',
      } as Record<SkillCategoryId, string>,
      levels: {
        avancé: 'avancé',
        intermédiaire: 'intermédiaire',
        débutant: 'débutant',
      } as Record<'avancé' | 'intermédiaire' | 'débutant', string>,
    },
    experiences: {
      title: 'Expériences professionnelles',
      lead: 'Sélectionnez une expérience pour consulter le détail des responsabilités et de la stack utilisée.',
      items: {
        'teo-group': {
          role: 'Développeur Web Full Stack (Consultant)',
          period: 'Mars 2024 – Juin 2025',
          summary:
            'Applications sur mesure (PHP POO, jQuery, Bootstrap), API REST, optimisation front-end et déploiement SVN Tortoise.',
          details: [
            'Conception et évolution d’applications web métier sur mesure.',
            'Développement et intégration d’API REST entre services.',
            'Optimisation des interfaces front-end pour la rapidité et la lisibilité.',
            'Gestion des versions et déploiements via SVN Tortoise.',
          ],
        },
        'jis-computing': {
          role: 'Développeur Web Full Stack',
          period: 'Avril 2021 – Février 2024',
          summary:
            'Applications sur mesure (PHP POO, jQuery, Bootstrap), API REST, optimisation front-end et déploiement SVN Tortoise.',
          details: [
            'Développement d’applications métier complètes (prospection, RH, stockage biomédical).',
            'Création et maintenance d’API REST sécurisées.',
            'Optimisation front-end responsive sous jQuery et Bootstrap.',
            'Suivi de code et déploiements continus avec SVN Tortoise.',
          ],
        },
        'qualitat-group': {
          role: 'Développeur Web Full Stack',
          period: 'Déc. 2020 – Mars 2021',
          summary: 'Développement et intégration de sites responsive multi-écrans.',
          details: [
            'Création et maintenance de portails web adaptatifs (desktop, tablette, mobile).',
            'Intégration soignée des maquettes et optimisation de l’affichage multi-écrans.',
          ],
        },
        mica: {
          role: 'Stage Maintenance Informatique',
          period: 'Avril – Juin 2019',
          summary: 'Maintenance informatique et assistance technique au sein du ministère.',
          details: [
            'Diagnostic et maintenance préventive/corrective des postes de travail.',
            'Support technique aux utilisateurs et accompagnement logiciel.',
          ],
        },
        'emmac-corporation': {
          role: 'Stage Développeur Web',
          period: 'Août – Oct. 2017',
          summary: 'Sites vitrines / e-commerce WordPress & SEO.',
          details: [
            'Création et administration de sites vitrines et e-commerce sous WordPress.',
            'Mise en place des bonnes pratiques de référencement naturel (SEO).',
          ],
        },
      } as Record<string, { role: string; period: string; summary: string; details: string[] }>,
    },
    projects: {
      title: 'Projets & Références',
      lead: 'Applications métier sur mesure, portails corporate, e-commerce et plateformes web livrés ou maintenus.',
      countSingle: 'référence affichée',
      countPlural: 'références affichées',
      tabs: {
        all: 'Tous',
        'saas-business': 'SaaS / Métier',
        'corporate-ecommerce': 'Corporate / E-commerce',
        other: 'Autres projets',
      } as Record<ProjectCategory, string>,
      onlineBadge: 'En ligne',
      restrictedBadge: 'Archivé / Accès restreint',
      viewSummary: 'Voir le résumé technique',
      visit: 'Visiter',
      copyDomain: 'Copier le domaine',
      copied: 'Copié',
      domainCopied: 'Domaine copié',
      note: 'Note : certains projets clients ou applications internes sont en accès restreint ou archivés. Les liens vérifiés actifs pointent directement vers les sites en ligne ; les autres références sont affichées sans lien cassé avec possibilité de copier le domaine ou de consulter le résumé technique.',
      modal: {
        close: 'Fermer la fenêtre',
        technicalSummary: 'Résumé technique',
        techStack: 'Stack technique',
        checkedOn: 'vérifié le',
        visitSite: 'Visiter le site',
        contactProject: 'Me contacter au sujet de ce projet',
        prevProject: 'Projet précédent',
        nextProject: 'Projet suivant',
        statusLabels: {
          active: 'En ligne (vérifié)',
          archived: 'Archivé / Accès restreint',
          internal: 'Application interne / Accès restreint',
          unverified: 'Archivé / Accès restreint',
        } as Record<LinkStatus, string>,
      },
      items: {
        crmconnect: {
          organization: 'Application métier',
          shortDescription: 'Gestion de prospection commerciale.',
          summary:
            'Application web conçue pour structurer le suivi de la prospection, centraliser les contacts et piloter l’avancement des opportunités commerciales.',
          technicalScope: [
            'Gestion des prospects et historique des relances',
            'Architecture back-end PHP POO / CodeIgniter & MySQL',
            'Interface web responsive pensée pour un usage métier quotidien',
          ],
          linkNote: 'Application métier client dédiée à la gestion de prospection (accès restreint).',
        },
        jisrh: {
          organization: 'JIS Computing',
          shortDescription: 'Gestion des ressources humaines.',
          summary:
            'Solution web dédiée à l’administration des ressources humaines, centralisant les dossiers collaborateurs et les opérations RH courantes.',
          technicalScope: [
            'Suivi administratif des équipes et droits d’accès',
            'Génération d’états imprimables avec Jasper Report',
            'API REST internes et base relationnelle MySQL',
          ],
          linkNote: 'Solution interne de gestion des ressources humaines (accès restreint).',
        },
        'bio-storage': {
          organization: 'Application métier',
          shortDescription: "Gestion de stockage d'échantillons biomédicaux.",
          summary:
            'Plateforme métier spécialisée dans le suivi, le classement et la traçabilité des échantillons biomédicaux en environnement de stockage.',
          technicalScope: [
            'Traçabilité précise des emplacements et mouvements d’échantillons',
            'Modélisation relationnelle rigoureuse sous MySQL',
            'Développement sur mesure et déploiement contrôlé',
          ],
          linkNote: 'Plateforme métier de gestion de stockage d’échantillons biomédicaux (accès restreint).',
        },
        'projet-100k-jeunes': {
          organization: 'Plateforme web',
          shortDescription:
            'Plateforme de soumission et participation aux projets de jeunes porteurs.',
          summary:
            'Plateforme web permettant aux jeunes porteurs de projets de déposer leurs dossiers, suivre les participations et centraliser les informations de candidature.',
          technicalScope: [
            'Formulaires structurés de dépôt de projet et suivi des dossiers',
            'Validation des données côté client et serveur',
            'Interface accessible et responsive multi-écrans',
          ],
          linkNote:
            'Plateforme de soumission et participation aux projets de jeunes porteurs (accès restreint ou archivé).',
        },
        teolls: {
          organization: 'TEO Group',
          shortDescription: "Portail web rattaché à l'écosystème TEO Group.",
          summary:
            'Site web corporate réalisé dans le cadre des missions pour TEO Group, orienté présentation des activités et lisibilité multi-écrans.',
          technicalScope: [
            'Intégration responsive multi-écrans',
            'Optimisation des performances front-end',
            'Déploiement et maintenance en production',
          ],
          linkNote: 'Site accessible lors de la dernière vérification (HTTP 200).',
        },
        teoechopharma: {
          organization: 'TEO Group',
          shortDescription: 'Plateforme web secteur santé / pharmacie.',
          summary:
            'Référence web dédiée au secteur pharmaceutique et médical au sein de l’écosystème TEO Group. Domaine actuellement inaccessible lors de la vérification automatique.',
          technicalScope: [
            'Présentation structurée des offres et contenus médicaux',
            'Intégration front-end adaptative',
            'Référence conservée avec statut archivé / restreint',
          ],
          linkNote: 'Domaine inaccessible lors de la dernière vérification (HTTP 502).',
        },
        teologustics: {
          organization: 'TEO Group',
          shortDescription: 'Site web dédié aux activités logistiques.',
          summary:
            'Référence web rattachée à TEO Group pour le volet logistique. Domaine actuellement inaccessible lors de la vérification automatique.',
          technicalScope: [
            'Architecture de pages orientée services et contact',
            'Compatibilité mobile et tablette',
            'Suivi technique et mise en ligne',
          ],
          linkNote: 'Domaine inaccessible lors de la dernière vérification (HTTP 502).',
        },
        occazetneuf: {
          organization: 'E-commerce',
          shortDescription: 'Plateforme web de vente et vitrine produits.',
          summary:
            'Site e-commerce / catalogue produits orienté consultation rapide et navigation intuitive sur mobile comme sur ordinateur.',
          technicalScope: [
            'Catalogue structuré pour produits neufs et d’occasion',
            'Parcours de consultation responsive et clair',
            'Lien vérifié actif en production (HTTP 200)',
          ],
          linkNote: 'Site accessible lors de la dernière vérification (HTTP 200).',
        },
        'qualitat-group': {
          organization: 'Qualitat Group',
          shortDescription: 'Site corporate responsive multi-écrans.',
          summary:
            'Portail institutionnel de Qualitat Group conçu pour offrir une présentation claire des activités sur l’ensemble des formats d’écran.',
          technicalScope: [
            'Design responsive multi-écrans',
            'Structure éditoriale claire',
            'Lien vérifié actif en production (HTTP 200)',
          ],
          linkNote: 'Site accessible lors de la dernière vérification (HTTP 200).',
        },
        'siab-benin': {
          organization: 'Corporate',
          shortDescription: 'Site institutionnel vérifié actif en ligne.',
          summary:
            'Plateforme web corporate présentant l’organisation, ses activités et ses canaux de contact avec une navigation accessible.',
          technicalScope: [
            'Mise en page responsive et lisible',
            'Optimisation des contenus pour le référencement',
            'Lien vérifié actif en production (HTTP 200)',
          ],
          linkNote: 'Site accessible lors de la dernière vérification (HTTP 200).',
        },
        emmaccorporation: {
          organization: 'EMMAC Corporation',
          shortDescription: 'Site vitrine / e-commerce WordPress & SEO.',
          summary:
            'Site réalisé sous WordPress avec un travail de structuration éditoriale et de référencement naturel (SEO). Toujours actif en production.',
          technicalScope: [
            'Intégration et administration WordPress',
            'Optimisations SEO de base et structure des pages',
            'Lien vérifié actif en production (HTTP 200)',
          ],
          linkNote: 'Site accessible lors de la dernière vérification (HTTP 200).',
        },
        besolutioninc: {
          organization: 'Corporate',
          shortDescription: 'Référence corporate (accès externe à vérifier).',
          summary:
            'Référence web corporate. Le domaine n’a pas répondu positivement lors de la dernière vérification (HTTP 502) et est donc affiché sans lien cassé.',
          technicalScope: [
            'Développement et intégration web',
            'Présentation claire de l’offre de services',
            'Domaine conservé en copie rapide avec statut non vérifié',
          ],
          linkNote: 'Domaine temporairement injoignable ou protégé (HTTP 502).',
        },
        osmat: {
          organization: 'Corporate / International',
          shortDescription: 'Site web international actif en ligne.',
          summary:
            'Plateforme web corporate internationale vérifiée active (HTTP 200), conçue pour une consultation rapide et claire.',
          technicalScope: [
            'Intégration responsive multi-supports',
            'Clarté éditoriale et performance de chargement',
            'Lien vérifié actif en production (HTTP 200)',
          ],
          linkNote: 'Site accessible lors de la dernière vérification (HTTP 200).',
        },
        poupouloupou: {
          organization: 'Plateforme web',
          shortDescription: 'Plateforme de pronostics de jeux loto.',
          summary:
            'Application web dédiée aux pronostics de jeux loto, offrant une consultation fluide des données et résultats. Vérifiée active en ligne (HTTP 200).',
          technicalScope: [
            'Interface web rapide adaptée à la consultation mobile',
            'Logique applicative structurée et base de données MySQL',
            'Lien vérifié actif en production (HTTP 200)',
          ],
          linkNote: 'Site accessible lors de la dernière vérification (HTTP 200).',
        },
        agencepi: {
          organization: 'Qualitat Group',
          shortDescription: 'Plateforme web agence digitale (archivée).',
          summary:
            'Site réalisé dans le cadre de la collaboration avec Qualitat Group. La vérification retourne HTTP 500 : le domaine est donc affiché en archive.',
          technicalScope: [
            'Intégration responsive multi-écrans',
            'Structure de contenu orientée agence',
            'Domaine archivé sans lien cliquable cassé',
          ],
          linkNote: 'Réponse serveur HTTP 500 lors de la dernière vérification.',
        },
        'discount-mag': {
          organization: 'Qualitat Group',
          shortDescription: 'Portail éditorial & promotionnel (archivé).',
          summary:
            'Référence rattachée à Qualitat Group. Domaine actuellement inaccessible lors de la vérification automatique : affiché avec copie rapide du domaine.',
          technicalScope: [
            'Gabarits éditoriaux responsives',
            'Mise en avant des offres et contenus',
            'Domaine archivé sans lien cliquable cassé',
          ],
          linkNote: 'Domaine inaccessible lors de la dernière vérification.',
        },
      } as Record<
        string,
        {
          organization: string;
          shortDescription: string;
          summary: string;
          technicalScope: string[];
          linkNote: string;
        }
      >,
    },
    contact: {
      title: 'Contact',
      lead: 'Échangeons sur votre projet web, une mission de conseil ou une opportunité Full Stack.',
      emailLabel: 'E-mail',
      phoneLabel: 'Téléphone / WhatsApp',
      locationLabel: 'Localisation',
      githubLabel: 'GitHub',
      copy: 'Copier',
      copied: 'Copié',
      formTitle: 'Envoyer un message',
      readyTitle: 'Votre message est prêt',
      readyBodyPrefix:
        'Les informations saisies ont été validées. Ouvrez votre messagerie ci-dessous pour transmettre le message directement à ',
      openMail: 'Ouvrir dans ma messagerie',
      editMessage: 'Modifier le message',
      nameLabel: 'Nom',
      namePlaceholder: 'Votre nom complet',
      emailInputLabel: 'Email',
      emailPlaceholder: 'vous@entreprise.com',
      projectTypeLabel: 'Type de projet',
      projectTypes: [
        'Application web sur mesure (SaaS / Métier)',
        'Site corporate ou e-commerce',
        'API REST / Intégration back-end',
        'Maintenance ou optimisation',
        'Opportunité de poste / Freelance',
      ],
      messageLabel: 'Message',
      messagePlaceholder:
        "Décrivez brièvement votre besoin, le contexte et l'échéance souhaitée.",
      submit: 'Préparer le message',
      mailProjectTypeLine: 'Type de projet',
      errors: {
        nameRequired: 'Veuillez renseigner votre nom.',
        emailInvalid: 'Veuillez saisir une adresse e-mail valide.',
        messageShort: 'Veuillez préciser votre besoin (au moins 15 caractères).',
      },
    },
    footer: {
      backToTop: 'Haut de page',
    },
  },
  en: {
    pageTitle: 'Ismaël Adéchina IDRISS — Full Stack Web Developer',
    nav: {
      about: 'About',
      skills: 'Skills',
      experiences: 'Experience',
      projects: 'Projects',
      contact: 'Contact',
      cta: 'Contact me',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      lightMode: 'Light mode',
      darkMode: 'Dark mode',
      lightAria: 'Switch to light mode',
      darkAria: 'Switch to dark mode',
    },
    hero: {
      role: 'Full Stack Web Developer (5+ years experience)',
      hook: 'Independent Full Stack web developer with 5+ years of experience, specializing in designing, building, and deploying robust, high-performing web applications with strong expertise in MySQL.',
      viewProjects: 'View projects',
      imageAlt: 'Minimalist web development workstation in natural daylight',
      stats: {
        experienceLabel: 'Experience',
        experienceValue: '5+ years',
        locationLabel: 'Location',
        locationValue: 'Cotonou, Benin',
        languagesLabel: 'Languages',
        languagesValue: 'French, English',
        specialtyLabel: 'Specialty',
        specialtyValue: 'Web apps & MySQL',
      },
    },
    about: {
      title: 'About',
      text: 'Based in Cotonou, Benin, I handle the full web application lifecycle: PHP/Node.js back-end architecture, relational and NoSQL database modeling, responsive front-end integration, REST API design, and deployment. My goal is to deliver clear, maintainable, and durable software tailored to real business and user needs.',
      educationLabel: 'Education',
      degree: "Professional Bachelor's Degree in Computer Systems & Software",
      institution: 'Institut Universitaire "LES COURS SONOU"',
      languagesLabel: 'Languages',
      languagesValue: 'French · English',
      locationLabel: 'Location',
    },
    skills: {
      title: 'Skills',
      lead: 'Technologies, frameworks, databases, and tools used daily across production web applications.',
      tabs: {
        all: 'All',
        frontend: 'Front-end & UI',
        backend: 'Back-end & CMS',
        'js-frameworks': 'JS / TS & Frameworks',
        databases: 'Databases',
        tools: 'Tools',
      } as Record<SkillCategoryId, string>,
      levels: {
        avancé: 'advanced',
        intermédiaire: 'intermediate',
        débutant: 'beginner',
      } as Record<'avancé' | 'intermédiaire' | 'débutant', string>,
    },
    experiences: {
      title: 'Professional Experience',
      lead: 'Select an experience to expand responsibilities and the technical stack used.',
      items: {
        'teo-group': {
          role: 'Full Stack Web Developer (Consultant)',
          period: 'March 2024 – June 2025',
          summary:
            'Custom web applications (OOP PHP, jQuery, Bootstrap), REST APIs, front-end optimization, and SVN Tortoise deployments.',
          details: [
            'Designed and evolved custom business web applications.',
            'Built and integrated REST APIs between internal services.',
            'Optimized front-end interfaces for speed and clarity.',
            'Managed version control and deployments via SVN Tortoise.',
          ],
        },
        'jis-computing': {
          role: 'Full Stack Web Developer',
          period: 'April 2021 – February 2024',
          summary:
            'Custom web applications (OOP PHP, jQuery, Bootstrap), REST APIs, front-end optimization, and SVN Tortoise deployments.',
          details: [
            'Developed end-to-end business apps (prospecting CRM, HR, biomedical storage).',
            'Created and maintained secure REST APIs.',
            'Delivered responsive front-end optimization using jQuery and Bootstrap.',
            'Handled versioning and continuous deployments with SVN Tortoise.',
          ],
        },
        'qualitat-group': {
          role: 'Full Stack Web Developer',
          period: 'Dec 2020 – March 2021',
          summary: 'Multi-screen responsive website development and integration.',
          details: [
            'Built and maintained adaptive web portals across desktop, tablet, and mobile.',
            'Implemented accurate UI layouts optimized for multi-screen rendering.',
          ],
        },
        mica: {
          role: 'IT Maintenance Intern',
          period: 'April – June 2019',
          summary: 'IT hardware/software maintenance and technical support at the ministry.',
          details: [
            'Diagnostics plus preventive and corrective workstation maintenance.',
            'User technical support and software assistance.',
          ],
        },
        'emmac-corporation': {
          role: 'Web Developer Intern',
          period: 'Aug – Oct 2017',
          summary: 'WordPress corporate / e-commerce websites & SEO.',
          details: [
            'Created and administered corporate and e-commerce WordPress sites.',
            'Applied foundational search engine optimization (SEO) practices.',
          ],
        },
      } as Record<string, { role: string; period: string; summary: string; details: string[] }>,
    },
    projects: {
      title: 'Projects & References',
      lead: 'Custom business software, corporate portals, e-commerce sites, and web platforms delivered or maintained.',
      countSingle: 'reference shown',
      countPlural: 'references shown',
      tabs: {
        all: 'All',
        'saas-business': 'SaaS / Business',
        'corporate-ecommerce': 'Corporate / E-commerce',
        other: 'Other projects',
      } as Record<ProjectCategory, string>,
      onlineBadge: 'Live',
      restrictedBadge: 'Archived / Restricted',
      viewSummary: 'View technical summary',
      visit: 'Visit',
      copyDomain: 'Copy domain',
      copied: 'Copied',
      domainCopied: 'Domain copied',
      note: 'Note: some client projects or internal applications are restricted or archived. Verified active links point directly to live sites; other references are displayed without broken links, offering domain copy and a technical summary.',
      modal: {
        close: 'Close modal',
        technicalSummary: 'Technical summary',
        techStack: 'Tech stack',
        checkedOn: 'checked on',
        visitSite: 'Visit website',
        contactProject: 'Contact me about this project',
        prevProject: 'Previous project',
        nextProject: 'Next project',
        statusLabels: {
          active: 'Live (verified)',
          archived: 'Archived / Restricted',
          internal: 'Internal application / Restricted',
          unverified: 'Archived / Restricted',
        } as Record<LinkStatus, string>,
      },
      items: {
        crmconnect: {
          organization: 'Business application',
          shortDescription: 'Sales prospecting management.',
          summary:
            'Web application designed to structure prospecting workflows, centralize contacts, and track sales opportunities.',
          technicalScope: [
            'Prospect tracking and follow-up history',
            'OOP PHP / CodeIgniter & MySQL back-end architecture',
            'Responsive interface built for daily business operations',
          ],
          linkNote: 'Client business app dedicated to sales prospecting (restricted access).',
        },
        jisrh: {
          organization: 'JIS Computing',
          shortDescription: 'Human resources management.',
          summary:
            'Web solution for human resources administration, centralizing employee records and daily HR workflows.',
          technicalScope: [
            'Administrative team records and access permissions',
            'Printable reports powered by Jasper Report',
            'Internal REST APIs and relational MySQL database',
          ],
          linkNote: 'Internal human resources management system (restricted access).',
        },
        'bio-storage': {
          organization: 'Business application',
          shortDescription: 'Biomedical sample storage management.',
          summary:
            'Specialized business platform for tracking, organizing, and tracing biomedical samples in storage environments.',
          technicalScope: [
            'Accurate location and movement traceability for samples',
            'Strict relational modeling in MySQL',
            'Custom development and controlled deployment',
          ],
          linkNote: 'Biomedical sample storage platform (restricted access).',
        },
        'projet-100k-jeunes': {
          organization: 'Web platform',
          shortDescription:
            'Submission and participation platform for young entrepreneurs.',
          summary:
            'Web platform enabling young project leaders to submit applications, track participation, and centralize review details.',
          technicalScope: [
            'Structured project submission forms and status tracking',
            'Client-side and server-side data validation',
            'Accessible multi-screen responsive interface',
          ],
          linkNote:
            'Youth project submission and participation platform (restricted or archived).',
        },
        teolls: {
          organization: 'TEO Group',
          shortDescription: 'Web portal part of the TEO Group ecosystem.',
          summary:
            'Corporate website built during TEO Group consulting engagements, focused on clear service presentation and multi-screen readability.',
          technicalScope: [
            'Multi-screen responsive integration',
            'Front-end performance optimization',
            'Production deployment and maintenance',
          ],
          linkNote: 'Site reachable at last check (HTTP 200).',
        },
        teoechopharma: {
          organization: 'TEO Group',
          shortDescription: 'Healthcare / pharmacy web platform.',
          summary:
            'Web reference for the pharmaceutical and medical branch of the TEO Group ecosystem. Domain currently unreachable during automated check.',
          technicalScope: [
            'Structured presentation of medical offerings and content',
            'Adaptive front-end integration',
            'Retained reference marked archived / restricted',
          ],
          linkNote: 'Domain unreachable at last check (HTTP 502).',
        },
        teologustics: {
          organization: 'TEO Group',
          shortDescription: 'Website dedicated to logistics operations.',
          summary:
            'Web reference tied to TEO Group logistics activities. Domain currently unreachable during automated check.',
          technicalScope: [
            'Service- and contact-oriented page architecture',
            'Mobile and tablet compatibility',
            'Technical follow-up and launch',
          ],
          linkNote: 'Domain unreachable at last check (HTTP 502).',
        },
        occazetneuf: {
          organization: 'E-commerce',
          shortDescription: 'Online retail and product catalog platform.',
          summary:
            'E-commerce / product catalog website built for quick browsing and intuitive navigation across mobile and desktop.',
          technicalScope: [
            'Structured catalog for new and pre-owned items',
            'Clear responsive browsing flow',
            'Verified live link in production (HTTP 200)',
          ],
          linkNote: 'Site reachable at last check (HTTP 200).',
        },
        'qualitat-group': {
          organization: 'Qualitat Group',
          shortDescription: 'Multi-screen responsive corporate site.',
          summary:
            'Corporate portal for Qualitat Group designed to clearly present company services across every screen size.',
          technicalScope: [
            'Multi-screen responsive design',
            'Clear editorial hierarchy',
            'Verified live link in production (HTTP 200)',
          ],
          linkNote: 'Site reachable at last check (HTTP 200).',
        },
        'siab-benin': {
          organization: 'Corporate',
          shortDescription: 'Institutional website verified live online.',
          summary:
            'Corporate web platform presenting the organization, activities, and contact channels with accessible navigation.',
          technicalScope: [
            'Readable responsive layout',
            'SEO-friendly content structure',
            'Verified live link in production (HTTP 200)',
          ],
          linkNote: 'Site reachable at last check (HTTP 200).',
        },
        emmaccorporation: {
          organization: 'EMMAC Corporation',
          shortDescription: 'WordPress corporate / e-commerce site & SEO.',
          summary:
            'Website built with WordPress covering editorial structure and foundational SEO. Still live in production.',
          technicalScope: [
            'WordPress integration and administration',
            'Foundational SEO and clean page hierarchy',
            'Verified live link in production (HTTP 200)',
          ],
          linkNote: 'Site reachable at last check (HTTP 200).',
        },
        besolutioninc: {
          organization: 'Corporate',
          shortDescription: 'Corporate reference (external access pending check).',
          summary:
            'Corporate web reference. The domain did not respond positively at last check (HTTP 502) and is shown without a broken link.',
          technicalScope: [
            'Web development and integration',
            'Clear service presentation',
            'Domain available via quick copy with unverified status',
          ],
          linkNote: 'Domain temporarily unreachable or protected (HTTP 502).',
        },
        osmat: {
          organization: 'Corporate / International',
          shortDescription: 'International corporate website live online.',
          summary:
            'International corporate web platform verified active (HTTP 200), designed for fast, clear browsing.',
          technicalScope: [
            'Cross-device responsive integration',
            'Editorial clarity and loading speed',
            'Verified live link in production (HTTP 200)',
          ],
          linkNote: 'Site reachable at last check (HTTP 200).',
        },
        poupouloupou: {
          organization: 'Web platform',
          shortDescription: 'Lottery prediction web platform.',
          summary:
            'Web application dedicated to lottery game predictions, delivering smooth access to data and results. Verified live (HTTP 200).',
          technicalScope: [
            'Fast web interface tailored for mobile consultation',
            'Structured application logic and MySQL database',
            'Verified live link in production (HTTP 200)',
          ],
          linkNote: 'Site reachable at last check (HTTP 200).',
        },
        agencepi: {
          organization: 'Qualitat Group',
          shortDescription: 'Digital agency web platform (archived).',
          summary:
            'Website built during the collaboration with Qualitat Group. Automated check returned HTTP 500, so the domain is marked archived.',
          technicalScope: [
            'Multi-screen responsive integration',
            'Agency-oriented content structure',
            'Archived domain with no broken clickable link',
          ],
          linkNote: 'Server responded HTTP 500 at last check.',
        },
        'discount-mag': {
          organization: 'Qualitat Group',
          shortDescription: 'Editorial & promotional portal (archived).',
          summary:
            'Reference built within Qualitat Group. Domain currently unreachable during automated check; quick copy provided instead.',
          technicalScope: [
            'Responsive editorial templates',
            'Structured highlights for offers and content',
            'Archived domain with no broken clickable link',
          ],
          linkNote: 'Domain unreachable at last check.',
        },
      } as Record<
        string,
        {
          organization: string;
          shortDescription: string;
          summary: string;
          technicalScope: string[];
          linkNote: string;
        }
      >,
    },
    contact: {
      title: 'Contact',
      lead: 'Let’s discuss your web project, consulting engagement, or Full Stack opportunity.',
      emailLabel: 'Email',
      phoneLabel: 'Phone / WhatsApp',
      locationLabel: 'Location',
      githubLabel: 'GitHub',
      copy: 'Copy',
      copied: 'Copied',
      formTitle: 'Send a message',
      readyTitle: 'Your message is ready',
      readyBodyPrefix:
        'Your details passed validation. Open your email client below to send the message directly to ',
      openMail: 'Open in email app',
      editMessage: 'Edit message',
      nameLabel: 'Name',
      namePlaceholder: 'Your full name',
      emailInputLabel: 'Email',
      emailPlaceholder: 'you@company.com',
      projectTypeLabel: 'Project type',
      projectTypes: [
        'Custom web application (SaaS / Business)',
        'Corporate or e-commerce website',
        'REST API / Back-end integration',
        'Maintenance or optimization',
        'Job opportunity / Freelance',
      ],
      messageLabel: 'Message',
      messagePlaceholder:
        'Briefly describe your goals, context, and target timeline.',
      submit: 'Prepare message',
      mailProjectTypeLine: 'Project type',
      errors: {
        nameRequired: 'Please enter your name.',
        emailInvalid: 'Please provide a valid email address.',
        messageShort: 'Please include a bit more detail (at least 15 characters).',
      },
    },
    footer: {
      backToTop: 'Back to top',
    },
  },
} as const;

export function getCopy(locale: Locale) {
  return UI_COPY[locale];
}
