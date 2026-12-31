import type { TranslationContent } from '../translation-types'

const translation: TranslationContent = {
  seo: {
    title: 'Ricardo Camilo | Ingénieur Frontend · Vue 3 & TypeScript',
    desc: "Développeur frontend avec plus de 5 ans en Vue.js, React et TypeScript. Je modernise des systèmes legacy et je livre vite grâce à l'IA, aux tests et à la revue de code. Ouvert aux postes à distance et au freelance.",
  },
  errorBoundary: { title: 'Une erreur est survenue.', retry: 'Réessayer' },
  nav: {
    work: 'Portfolio',
    about: 'À propos',
    services: 'Services',
    career: 'Parcours',
    contact: 'Contact',
    menu: 'Menu',
  },
  a11y: {
    skipToContent: 'Aller au contenu principal',
    selectLanguage: 'Sélectionner la langue',
    languageSelection: 'Sélection de langue',
  },
  hero: {
    title: 'Ingénieur Frontend',
    subtitle: 'Vue.js & TypeScript',
    desc: "Plus de 5 ans à créer des interfaces avec Vue.js, React et TypeScript. J'évolue vers le full stack en construisant DIA, mon propre produit.",
    cta: 'Discutons',
    badge: 'Ouvert au télétravail et au freelance',
  },
  about: {
    quote: 'Un bon travail est testé, relu et livré.',
    bio: "Je suis Ricardo Camilo, développeur frontend avec plus de 5 ans d'expérience en Vue.js, React et TypeScript. Je modernise des systèmes legacy et j'élargis vers le full stack avec DIA, un produit en Ruby on Rails et PostgreSQL que j'ai construit et que je maintiens en production.",
    details:
      "J'utilise des agents IA pour livrer plus vite, et je relis, teste et assume chaque ligne qui part en production.",
    stats: { exp: '5+ ans', projects: '20+', eng: 'Anglais C1' },
    statsLabels: { exp: 'Expérience', projects: 'Projets', eng: 'Maîtrise' },
    portraitAlt: 'Portrait de Ricardo Camilo',
  },
  services: {
    s1: {
      title: 'Migration vers Vue 3 et TypeScript',
      desc: "Je migre des systèmes legacy et des apps Vue 2 ou jQuery vers Vue 3 et TypeScript, par étapes, sans interrompre l'activité.",
    },
    s2: {
      title: 'Outils internes sur mesure',
      desc: 'Tableaux de bord, formulaires et automatisations qui remplacent les tableurs et le travail manuel par un outil simple.',
    },
    s3: {
      title: 'Sites rapides et optimisés SEO',
      desc: 'Landing pages et sites en Next.js ou Nuxt, rapides, accessibles et faciles à trouver sur Google.',
    },
  },
  skills: { title: 'Technologies', subtitle: '& Outils' },
  work: {
    title: 'Travaux',
    subtitle: 'Sélectionnés',
    viewAll: 'Voir GitHub complet',
    viewProject: 'Voir le Projet',
    viewFullSize: 'Voir en taille réelle',
    projectCategory: 'Catégorie du projet',
    featured: 'Projet principal',
    studies: "Projets d'étude",
    projects: {
      dia: "Mon projet principal : un journal et une communauté de rêves, privé par défaut. Il montre les liens entre les rêves et propose des réflexions avec l'IA. Réalisé avec Ruby on Rails et PostgreSQL, avec tests automatisés et CI.",
      'itu-pneus': "Site d'un magasin de pneus, avec services, offres et contact.",
      'edificio-canada': "Landing page d'un immeuble résidentiel à Belo Horizonte, au Brésil.",
      'pomodoro-claw':
        'Minuteur Pomodoro où chaque session terminée rapporte un objet à collectionner.',
      'tree-ascension': 'Jeu idle de tower defense en Canvas, jouable dans le navigateur.',
      savana: "Étude d'animalerie en deux langues, avec panier et état global.",
      'breath-natural':
        "Étude de boutique de plantes avec panier, traductions et données d'une API.",
      'food-hut': 'Landing page de livraison de repas, une étude basée sur un design Figma.',
      ambrosia:
        'Article interactif sur une variété de pomme, écrit en Rust et compilé en WebAssembly.',
    },
  },
  career: {
    title: 'Parcours',
    subtitle: 'Professionnel',
    present: 'Actuellement',
    timeline: [
      {
        id: 1,
        period: 'Jul 2025 — Présent',
        company: 'Consir Informática',
        role: 'Ingénieur Frontend',
        desc: "Migration d'un système interne ancien vers Vue 3 et TypeScript, avec Pinia et PWA. J'utilise des agents IA au quotidien, avec l'appui des tests et de la CI.",
        tags: ['Vue 3', 'TypeScript', 'Pinia', 'PWA'],
      },
      {
        id: 3,
        period: 'Jan 2025 — Jul 2025',
        company: 'Freelance',
        role: 'Consultant Frontend',
        desc: 'Sites et outils pour des clients comme Itu Pneus et RvOne, avec une attention à la performance et au SEO.',
        tags: ['Next.js 15', 'SEO', 'Consulting'],
      },
      {
        id: 4,
        period: 'Oct 2021 — Déc 2024',
        company: 'Labi9 Tecnologia',
        role: 'Développeur Frontend',
        desc: "3+ ans dans l'écosystème fintech. Développement d'interfaces complexes avec React, Qwik et Nuxt.",
        tags: ['React', 'Nuxt', 'Fintech'],
      },
      {
        id: 5,
        period: '2019',
        company: 'SIALOG Software',
        role: 'Stagiaire Technique',
        desc: 'Fondamentaux en Ruby on Rails et JasperReports pour la logistique.',
        tags: ['Ruby on Rails', 'Git'],
      },
    ],
  },
  certs: {
    title: 'Reconnaissance',
    subtitle: 'et certifications',
    proficiency: 'Compétence en anglais',
    certificate: 'Certificat EF SET',
    level: 'C1 Avancé',
  },
  cta: {
    title: 'Améliorez votre',
    subtitle: 'Produit digital',
    desc: "Vous avez un poste ou un projet ? Dites-moi ce qu'il vous faut et je vous dirai comment je peux aider.",
    button: "M'envoyer un email",
    whatsapp: 'WhatsApp',
    whatsappMessage:
      "Bonjour Ricardo ! J'ai vu votre portfolio et j'aimerais parler d'un poste ou d'un projet.",
  },
  footer: {
    rights: 'Tous droits réservés.',
    links: 'Liens de pied de page',
    github: 'Visiter le profil GitHub',
    scrollTop: 'Remonter en haut de page',
  },
}

export default translation
