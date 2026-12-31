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
    desc: "Je crée des interfaces avec Vue.js, React et TypeScript depuis plus de 5 ans. En dehors du travail, je développe DIA, mon propre produit en Ruby on Rails, de la base de données à l'écran.",
    cta: 'Discutons',
    badge: 'Ouvert au télétravail et au freelance',
  },
  about: {
    quote: "J'aime livrer ce qui fonctionne et que quelqu'un d'autre peut maintenir.",
    bio: 'Je suis Ricardo Camilo, dev frontend depuis plus de 5 ans avec Vue.js, React et TypeScript. Au travail, je fais passer un système legacy à Vue 3. En dehors, je fais tourner DIA, mon propre produit en Ruby on Rails et PostgreSQL.',
    details:
      "J'utilise des agents d'IA tous les jours pour gagner du temps, mais tout ce qui part en production passe par moi : je le lis, je le teste et j'assume le résultat.",
    stats: { exp: '5+ ans', projects: '20+', eng: 'Anglais C1' },
    statsLabels: { exp: 'Expérience', projects: 'Projets', eng: 'Maîtrise' },
    portraitAlt: 'Portrait de Ricardo Camilo',
  },
  services: {
    s1: {
      title: 'Migration vers Vue 3 et TypeScript',
      desc: 'Je reprends des systèmes anciens en Vue 2 ou jQuery et je les passe à Vue 3 et TypeScript petit à petit, sans casser ce qui marche déjà.',
    },
    s2: {
      title: 'Outils internes sur mesure',
      desc: 'Si votre équipe vit dans les tableurs et le travail manuel, je crée un système simple qui règle ça.',
    },
    s3: {
      title: 'Sites rapides et optimisés SEO',
      desc: 'Des landing pages et des sites en Next.js ou Nuxt qui chargent vite et apparaissent sur Google.',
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
      dia: "Mon projet principal. Un journal de rêves avec une communauté, privé par défaut, qui montre les liens entre les rêves et propose des réflexions par IA. Je l'ai fait en Ruby on Rails et PostgreSQL, avec des tests et de la CI.",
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
        desc: "Je migre un système legacy vers Vue 3 et TypeScript, avec Pinia et PWA, et je m'occupe des corrections qui touchent le front et l'API. J'utilise des agents d'IA au quotidien, avec des tests et de la code review à chaque livraison.",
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
    title: 'Vous avez un projet',
    subtitle: 'en tête ?',
    desc: 'Dites-moi ce dont vous avez besoin, un poste ou une mission freelance, et je vous réponds comment je peux aider.',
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
