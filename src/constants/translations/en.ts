import type { TranslationContent } from '../translation-types'

const translation: TranslationContent = {
  seo: {
    title: 'Ricardo Camilo | Frontend Engineer · Vue 3 & TypeScript',
    desc: 'Frontend engineer, 5+ years in Vue.js, React and TypeScript. I modernize legacy apps and ship fast with AI, tests and code review. Open to remote and freelance work.',
  },
  errorBoundary: { title: 'Something went wrong.', retry: 'Try again' },
  nav: {
    work: 'Portfolio',
    about: 'About',
    services: 'Services',
    career: 'Career',
    contact: 'Contact',
    menu: 'Menu',
  },
  a11y: {
    skipToContent: 'Skip to main content',
    selectLanguage: 'Select language',
    languageSelection: 'Language selection',
  },
  hero: {
    title: 'Frontend Engineer',
    subtitle: 'Vue.js & TypeScript',
    desc: '5+ years building interfaces with Vue.js, React and TypeScript. Now growing into full stack by building DIA, my own product.',
    cta: "Let's Talk",
    badge: 'Open to remote roles & freelance',
  },
  about: {
    quote: 'Good work is tested, reviewed and delivered.',
    bio: "I'm Ricardo Camilo, a frontend developer with 5+ years of experience in Vue.js, React and TypeScript. I modernize legacy systems and I'm expanding into full stack with DIA, a Ruby on Rails and PostgreSQL product I built and run in production.",
    details:
      'I use AI agents to ship faster, and I review, test and own every line that reaches production.',
    stats: { exp: '5+ Years', projects: '20+', eng: 'English C1' },
    statsLabels: { exp: 'Experience', projects: 'Projects', eng: 'Proficiency' },
    portraitAlt: 'Ricardo Camilo Portrait',
  },
  services: {
    s1: {
      title: 'Vue.js & React Development',
      desc: 'Robust applications with Vue 3, Next.js, and Nuxt. Clean code, tested and ready for scale.',
    },
    s2: {
      title: 'Legacy System Modernization',
      desc: 'Expertise in migrating legacy systems to modern stacks like Vue 3 and TypeScript.',
    },
    s3: {
      title: 'Performance & SEO',
      desc: 'Fast, accessible pages that are easy to find in search engines.',
    },
  },
  skills: { title: 'Tech', subtitle: 'Stack' },
  work: {
    title: 'Selected',
    subtitle: 'Works',
    viewAll: 'View Full GitHub',
    viewProject: 'View Project',
    viewFullSize: 'View full size',
    projectCategory: 'Category',
    featured: 'Main project',
    projects: {
      dia: 'My main project: a dream journal and community, private by default. It maps the connections between dreams and offers AI reflections. Built with Ruby on Rails and PostgreSQL, with automated tests and CI.',
      'itu-pneus': 'Website for a tire shop, with services, offers and contact.',
      'edificio-canada': 'Landing page for a residential building in Belo Horizonte, Brazil.',
      'pomodoro-claw': 'Pomodoro timer where each finished session earns a collectible.',
      'tree-ascension': 'Idle tower defense game drawn on Canvas, playable in the browser.',
      savana: 'Pet shop study in two languages, with a cart and global state.',
      'breath-natural': 'Plant shop study with a cart, translations and data from an API.',
      'food-hut': 'Food delivery landing page, a study built from a Figma design.',
      ambrosia:
        'Interactive article about an apple variety, written in Rust and compiled to WebAssembly.',
    },
  },
  career: {
    title: 'Professional',
    subtitle: 'History',
    present: 'Present',
    timeline: [
      {
        id: 1,
        period: 'Nov 2025 — Present',
        company: 'Consir Informática',
        role: 'Frontend Engineer',
        desc: 'Migrating a legacy internal system to Vue 3 and TypeScript, with Pinia and PWA. I use AI agents daily, backed by tests and CI.',
        tags: ['Vue 3', 'TypeScript', 'Pinia', 'PWA'],
      },
      {
        id: 2,
        period: 'Jul 2025 — Nov 2025',
        company: 'Consir Informática',
        role: 'Mid Frontend Engineer',
        desc: 'Development and maintenance of business systems with Vue.js and TypeScript.',
        tags: ['Vue.js', 'TypeScript', 'Enterprise'],
      },
      {
        id: 3,
        period: 'Jan 2025 — Jul 2025',
        company: 'Freelance',
        role: 'Frontend Consultant',
        desc: 'Websites and tools for clients such as Itu Pneus and RvOne, with care for performance and SEO.',
        tags: ['Next.js 15', 'SEO', 'Consultancy'],
      },
      {
        id: 4,
        period: 'Oct 2021 — Dec 2024',
        company: 'Labi9 Tecnologia',
        role: 'Frontend Developer',
        desc: '3+ years in fintech ecosystem. Complex interface development with React, Qwik and Nuxt.',
        tags: ['React', 'Nuxt', 'Fintech'],
      },
      {
        id: 5,
        period: '2019',
        company: 'SIALOG Software',
        role: 'Tech Intern',
        desc: 'Foundations in Ruby on Rails and JasperReports for logistics.',
        tags: ['Ruby on Rails', 'Git'],
      },
    ],
  },
  certs: {
    title: 'Recognition',
    subtitle: '& Certifications',
    proficiency: 'English Proficiency',
    certificate: 'EF SET Certificate',
    level: 'C1 Advanced',
  },
  cta: {
    title: 'Upgrade your',
    subtitle: 'Digital Product',
    desc: 'Have a job opening or a project? Tell me what you need and I will reply with how I can help.',
    button: 'Email Me',
    whatsapp: 'WhatsApp Me',
    whatsappMessage:
      'Hi Ricardo! I saw your portfolio and would like to talk about a role or a project.',
  },
  footer: {
    rights: 'All rights reserved.',
    links: 'Footer links',
    github: 'Visit GitHub profile',
    scrollTop: 'Scroll to top of page',
  },
}

export default translation
