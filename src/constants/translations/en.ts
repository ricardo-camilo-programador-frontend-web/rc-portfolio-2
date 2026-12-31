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
    desc: "I've been building interfaces with Vue.js, React and TypeScript for over 5 years. Outside work, I build DIA, my own Ruby on Rails product, from the database to the screen.",
    cta: "Let's talk",
    badge: 'Open to remote roles and freelance',
  },
  about: {
    quote: 'I like shipping things that work and that someone else can maintain.',
    bio: "I'm Ricardo Camilo, a frontend dev for over 5 years with Vue.js, React and TypeScript. At work, I'm moving a legacy system to Vue 3. Outside work, I keep DIA running, my own product built with Ruby on Rails and PostgreSQL.",
    details:
      'I use AI agents every day to save time, but everything that goes to production goes through me: I read it, test it and own the result.',
    stats: { exp: '5+ Years', projects: '20+', eng: 'English C1' },
    statsLabels: { exp: 'Experience', projects: 'Projects', eng: 'Proficiency' },
    portraitAlt: 'Ricardo Camilo Portrait',
  },
  services: {
    s1: {
      title: 'Migration to Vue 3 and TypeScript',
      desc: 'I take old Vue 2 or jQuery systems and move them to Vue 3 and TypeScript step by step, without breaking what already works.',
    },
    s2: {
      title: 'Custom internal tools',
      desc: 'If your team lives in spreadsheets and manual work, I build a simple system that fixes that.',
    },
    s3: {
      title: 'Fast websites with SEO',
      desc: 'Landing pages and sites in Next.js or Nuxt that load fast and show up on Google.',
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
    studies: 'Study projects',
    projects: {
      dia: "My main project. It's a dream journal with a community, private by default, that shows how dreams connect and offers AI reflections. I built it with Ruby on Rails and PostgreSQL, with tests and CI.",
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
        period: 'Jul 2025 — Present',
        company: 'Consir Informática',
        role: 'Frontend Engineer',
        desc: "I'm migrating a legacy system to Vue 3 and TypeScript, with Pinia and PWA, and I handle fixes that span the front end and the API. I use AI agents every day, with tests and code review on every delivery.",
        tags: ['Vue 3', 'TypeScript', 'Pinia', 'PWA'],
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
    title: 'Got a project',
    subtitle: 'in mind?',
    desc: "Tell me what you need, a job or a freelance project, and I'll reply with how I can help.",
    button: 'Email me',
    whatsapp: 'Message me on WhatsApp',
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
