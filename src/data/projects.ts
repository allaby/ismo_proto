import { ProjectItem } from '../types/portfolio';

export const HERO_IMAGE = '/src/assets/images/hero_developer_workspace_1798557820071.jpg';

export const PROJECTS: ProjectItem[] = [
  // SaaS / Métier
  {
    id: 'crmconnect',
    index: '01',
    title: 'CRMConnect',
    category: 'saas-business',
    linkId: 'crmconnect',
    organization: 'Application métier',
    shortDescription: 'Gestion de prospection commerciale.',
    summary:
      'Application web conçue pour structurer le suivi de la prospection, centraliser les contacts et piloter l’avancement des opportunités commerciales.',
    technicalScope: [
      'Gestion des prospects et historique des relances',
      'Architecture back-end PHP POO / CodeIgniter & MySQL',
      'Interface web responsive pensée pour un usage métier quotidien',
    ],
    stack: ['PHP (POO)', 'CodeIgniter', 'MySQL', 'jQuery', 'Bootstrap'],
    blueprint: 'crm-pipeline',
  },
  {
    id: 'jisrh',
    index: '02',
    title: 'JisRH',
    category: 'saas-business',
    linkId: 'jisrh',
    organization: 'JIS Computing',
    shortDescription: 'Gestion des ressources humaines.',
    summary:
      'Solution web dédiée à l’administration des ressources humaines, centralisant les dossiers collaborateurs et les opérations RH courantes.',
    technicalScope: [
      'Suivi administratif des équipes et droits d’accès',
      'Génération d’états imprimables avec Jasper Report',
      'API REST internes et base relationnelle MySQL',
    ],
    stack: ['PHP (POO)', 'MySQL', 'Bootstrap', 'jQuery', 'Jasper Report'],
    blueprint: 'hr-matrix',
  },
  {
    id: 'bio-storage',
    index: '03',
    title: 'Bio Storage',
    category: 'saas-business',
    linkId: 'bio-storage',
    organization: 'Application métier',
    shortDescription: "Gestion de stockage d'échantillons biomédicaux.",
    summary:
      'Plateforme métier spécialisée dans le suivi, le classement et la traçabilité des échantillons biomédicaux en environnement de stockage.',
    technicalScope: [
      'Traçabilité précise des emplacements et mouvements d’échantillons',
      'Modélisation relationnelle rigoureuse sous MySQL',
      'Développement sur mesure et déploiement contrôlé',
    ],
    stack: ['PHP (POO)', 'MySQL', 'API REST', 'Bootstrap', 'jQuery'],
    image: '/src/assets/images/project_mytransporteo_1798557820567.jpg',
    imageAlt:
      'Conteneur médical isotherme blanc et bleu cobalt représentant Bio Storage',
  },
  {
    id: 'projet-100k-jeunes',
    index: '04',
    title: 'Projet 100K Jeunes',
    category: 'saas-business',
    linkId: 'projet-100k-jeunes',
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
    stack: ['PHP (POO)', 'MySQL', 'JavaScript', 'Bootstrap'],
    blueprint: 'youth-platform',
  },

  // Corporate / E-commerce
  {
    id: 'teolls',
    index: '05',
    title: 'teolls.com',
    category: 'corporate-ecommerce',
    linkId: 'teolls',
    organization: 'TEO Group',
    shortDescription: "Portail web rattaché à l'écosystème TEO Group.",
    summary:
      'Site web corporate réalisé dans le cadre des missions pour TEO Group, orienté présentation des activités et lisibilité multi-écrans.',
    technicalScope: [
      'Intégration responsive multi-écrans',
      'Optimisation des performances front-end',
      'Déploiement et maintenance en production',
    ],
    stack: ['HTML', 'CSS', 'PHP', 'Bootstrap', 'MySQL'],
    blueprint: 'corporate-portal',
  },
  {
    id: 'teoechopharma',
    index: '06',
    title: 'teoechopharma.com',
    category: 'corporate-ecommerce',
    linkId: 'teoechopharma',
    organization: 'TEO Group',
    shortDescription: 'Plateforme web secteur santé / pharmacie.',
    summary:
      'Référence web dédiée au secteur pharmaceutique et médical au sein de l’écosystème TEO Group. Domaine actuellement inaccessible lors de la vérification automatique.',
    technicalScope: [
      'Présentation structurée des offres et contenus médicaux',
      'Intégration front-end adaptative',
      'Référence conservée avec statut archivé / restreint',
    ],
    stack: ['PHP', 'MySQL', 'Bootstrap', 'JavaScript'],
    image: '/src/assets/images/project_teomed_1798557820169.jpg',
    imageAlt:
      'Dispositifs médicaux modernes disposés sur pierre claire représentant teoechopharma.com',
  },
  {
    id: 'teologustics',
    index: '07',
    title: 'teologustics.com',
    category: 'corporate-ecommerce',
    linkId: 'teologustics',
    organization: 'TEO Group',
    shortDescription: 'Site web dédié aux activités logistiques.',
    summary:
      'Référence web rattachée à TEO Group pour le volet logistique. Domaine actuellement inaccessible lors de la vérification automatique.',
    technicalScope: [
      'Architecture de pages orientée services et contact',
      'Compatibilité mobile et tablette',
      'Suivi technique et mise en ligne',
    ],
    stack: ['PHP', 'MySQL', 'Bootstrap', 'jQuery'],
    blueprint: 'stock-grid',
  },
  {
    id: 'occazetneuf',
    index: '08',
    title: 'occazetneuf.com',
    category: 'corporate-ecommerce',
    linkId: 'occazetneuf',
    organization: 'E-commerce',
    shortDescription: 'Plateforme web de vente et vitrine produits.',
    summary:
      'Site e-commerce / catalogue produits orienté consultation rapide et navigation intuitive sur mobile comme sur ordinateur.',
    technicalScope: [
      'Catalogue structuré pour produits neufs et d’occasion',
      'Parcours de consultation responsive et clair',
      'Lien vérifié actif en production (HTTP 200)',
    ],
    stack: ['PHP', 'WordPress / MySQL', 'CSS', 'SEO'],
    blueprint: 'ecommerce-market',
  },
  {
    id: 'qualitat-group',
    index: '09',
    title: 'qualitat-group.net',
    category: 'corporate-ecommerce',
    linkId: 'qualitat-group',
    organization: 'Qualitat Group',
    shortDescription: 'Site corporate responsive multi-écrans.',
    summary:
      'Portail institutionnel de Qualitat Group conçu pour offrir une présentation claire des activités sur l’ensemble des formats d’écran.',
    technicalScope: [
      'Design responsive multi-écrans',
      'Structure éditoriale claire',
      'Lien vérifié actif en production (HTTP 200)',
    ],
    stack: ['HTML', 'CSS', 'Bootstrap', 'PHP', 'MySQL'],
    image: '/src/assets/images/project_enterprise_saas_1798557820962.jpg',
    imageAlt:
      'Tablette aluminium et documents blancs sur bureau minimaliste représentant qualitat-group.net',
  },
  {
    id: 'siab-benin',
    index: '10',
    title: 'siab-benin.com',
    category: 'corporate-ecommerce',
    linkId: 'siab-benin',
    organization: 'Corporate',
    shortDescription: 'Site institutionnel vérifié actif en ligne.',
    summary:
      'Plateforme web corporate présentant l’organisation, ses activités et ses canaux de contact avec une navigation accessible.',
    technicalScope: [
      'Mise en page responsive et lisible',
      'Optimisation des contenus pour le référencement',
      'Lien vérifié actif en production (HTTP 200)',
    ],
    stack: ['WordPress', 'PHP', 'MySQL', 'SEO'],
    image: '/src/assets/images/project_gesco_gestock_1798557821010.jpg',
    imageAlt:
      'Architecture moderne lumineuse représentant le portail siab-benin.com',
  },
  {
    id: 'emmaccorporation',
    index: '11',
    title: 'emmaccorporation.com',
    category: 'corporate-ecommerce',
    linkId: 'emmaccorporation',
    organization: 'EMMAC Corporation',
    shortDescription: 'Site vitrine / e-commerce WordPress & SEO.',
    summary:
      'Site réalisé sous WordPress avec un travail de structuration éditoriale et de référencement naturel (SEO). Toujours actif en production.',
    technicalScope: [
      'Intégration et administration WordPress',
      'Optimisations SEO de base et structure des pages',
      'Lien vérifié actif en production (HTTP 200)',
    ],
    stack: ['WordPress', 'SEO', 'HTML', 'CSS'],
    blueprint: 'wordpress-industrial',
  },
  {
    id: 'besolutioninc',
    index: '12',
    title: 'Besolutioninc.com',
    category: 'corporate-ecommerce',
    linkId: 'besolutioninc',
    organization: 'Corporate',
    shortDescription: 'Référence corporate (accès externe à vérifier).',
    summary:
      'Référence web corporate. Le domaine n’a pas répondu positivement lors de la dernière vérification (HTTP 502) et est donc affiché sans lien cassé.',
    technicalScope: [
      'Développement et intégration web',
      'Présentation claire de l’offre de services',
      'Domaine conservé en copie rapide avec statut non vérifié',
    ],
    stack: ['WordPress', 'PHP', 'CSS', 'SEO'],
    blueprint: 'agency-editorial',
  },
  {
    id: 'osmat',
    index: '13',
    title: 'Osmat.ca',
    category: 'corporate-ecommerce',
    linkId: 'osmat',
    organization: 'Corporate / International',
    shortDescription: 'Site web international actif en ligne.',
    summary:
      'Plateforme web corporate internationale vérifiée active (HTTP 200), conçue pour une consultation rapide et claire.',
    technicalScope: [
      'Intégration responsive multi-supports',
      'Clarté éditoriale et performance de chargement',
      'Lien vérifié actif en production (HTTP 200)',
    ],
    stack: ['HTML', 'CSS', 'PHP', 'WordPress'],
    blueprint: 'corporate-portal',
  },

  // Autres projets
  {
    id: 'poupouloupou',
    index: '14',
    title: 'Poupouloupou.com',
    category: 'other',
    linkId: 'poupouloupou',
    organization: 'Plateforme web',
    shortDescription: 'Plateforme de pronostics de jeux loto.',
    summary:
      'Application web dédiée aux pronostics de jeux loto, offrant une consultation fluide des données et résultats. Vérifiée active en ligne (HTTP 200).',
    technicalScope: [
      'Interface web rapide adaptée à la consultation mobile',
      'Logique applicative structurée et base de données MySQL',
      'Lien vérifié actif en production (HTTP 200)',
    ],
    stack: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap'],
    image: '/src/assets/images/project_filmafrik_1798557821396.jpg',
    imageAlt:
      'Ambiance sombre à faisceau bleu cobalt représentant Poupouloupou.com',
  },
  {
    id: 'agencepi',
    index: '15',
    title: 'agencepi.info',
    category: 'other',
    linkId: 'agencepi',
    organization: 'Qualitat Group',
    shortDescription: 'Plateforme web agence digitale (archivée).',
    summary:
      'Site réalisé dans le cadre de la collaboration avec Qualitat Group. La vérification retourne HTTP 500 : le domaine est donc affiché en archive.',
    technicalScope: [
      'Intégration responsive multi-écrans',
      'Structure de contenu orientée agence',
      'Domaine archivé sans lien cliquable cassé',
    ],
    stack: ['HTML', 'CSS', 'Bootstrap', 'PHP'],
    blueprint: 'agency-editorial',
  },
  {
    id: 'discount-mag',
    index: '16',
    title: 'discount-mag.agence.info',
    category: 'other',
    linkId: 'discount-mag',
    organization: 'Qualitat Group',
    shortDescription: 'Portail éditorial & promotionnel (archivé).',
    summary:
      'Référence rattachée à Qualitat Group. Domaine actuellement inaccessible lors de la vérification automatique : affiché avec copie rapide du domaine.',
    technicalScope: [
      'Gabarits éditoriaux responsives',
      'Mise en avant des offres et contenus',
      'Domaine archivé sans lien cliquable cassé',
    ],
    stack: ['HTML', 'CSS', 'Bootstrap', 'PHP'],
    blueprint: 'magazine-layout',
  },
];
