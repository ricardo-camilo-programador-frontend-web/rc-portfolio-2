import type { TranslationContent } from '../translation-types'

const translation: TranslationContent = {
  seo: {
    title: 'Ricardo Camilo | Frontend-Ingenieur · Vue 3 & TypeScript',
    desc: 'Frontend-Entwickler mit über 5 Jahren in Vue.js, React und TypeScript. Ich modernisiere Legacy-Systeme und liefere schnell mit KI, Tests und Code-Reviews. Offen für Remote-Stellen und Freelance.',
  },
  errorBoundary: { title: 'Etwas ist schiefgelaufen.', retry: 'Erneut versuchen' },
  nav: {
    work: 'Portfolio',
    about: 'Über',
    services: 'Dienstleistungen',
    career: 'Karriere',
    contact: 'Kontakt',
    menu: 'Menü',
  },
  a11y: {
    skipToContent: 'Zum Hauptinhalt springen',
    selectLanguage: 'Sprache auswählen',
    languageSelection: 'Sprachauswahl',
  },
  hero: {
    title: 'Frontend-Ingenieur',
    subtitle: 'Vue.js & TypeScript',
    desc: 'Über 5 Jahre Oberflächen mit Vue.js, React und TypeScript. Mit DIA, meinem eigenen Produkt, entwickle ich mich Richtung Full Stack.',
    cta: 'Gespräch führen',
    badge: 'Offen für Remote-Stellen & Freelance',
  },
  about: {
    quote: 'Gute Arbeit ist getestet, geprüft und geliefert.',
    bio: 'Ich bin Ricardo Camilo, Frontend-Entwickler mit über 5 Jahren Erfahrung in Vue.js, React und TypeScript. Ich modernisiere Legacy-Systeme und erweitere mich mit DIA Richtung Full Stack, einem Produkt mit Ruby on Rails und PostgreSQL, das ich gebaut habe und in Produktion betreibe.',
    details:
      'Ich nutze KI-Agenten, um schneller zu liefern, und prüfe, teste und verantworte jede Zeile, die in Produktion geht.',
    stats: { exp: '5+ Jahre', projects: '20+', eng: 'Englisch C1' },
    statsLabels: { exp: 'Erfahrung', projects: 'Projekte', eng: 'Kompetenz' },
    portraitAlt: 'Porträt von Ricardo Camilo',
  },
  services: {
    s1: {
      title: 'Migration zu Vue 3 & TypeScript',
      desc: 'Ich migriere Altsysteme sowie Vue-2- und jQuery-Apps schrittweise zu Vue 3 und TypeScript, ohne den Betrieb zu unterbrechen.',
    },
    s2: {
      title: 'Interne Tools nach Maß',
      desc: 'Dashboards, Formulare und Automatisierungen, die Tabellen und Handarbeit durch ein einfaches System ersetzen.',
    },
    s3: {
      title: 'Schnelle Websites mit SEO',
      desc: 'Landingpages und Websites mit Next.js oder Nuxt: schnell, barrierearm und bei Google leicht zu finden.',
    },
  },
  skills: { title: 'Technologien', subtitle: '& Werkzeuge' },
  work: {
    title: 'Ausgewählte',
    subtitle: 'Arbeiten',
    viewAll: 'Vollständiges GitHub anzeigen',
    viewProject: 'Projekt ansehen',
    viewFullSize: 'Vollständige Größe anzeigen',
    projectCategory: 'Projektkategorie',
    featured: 'Hauptprojekt',
    studies: 'Lernprojekte',
    projects: {
      dia: 'Mein Hauptprojekt: ein Traumtagebuch mit Community, standardmäßig privat. Es zeigt Verbindungen zwischen Träumen und bietet KI-Reflexionen. Gebaut mit Ruby on Rails und PostgreSQL, mit automatisierten Tests und CI.',
      'itu-pneus': 'Website eines Reifenhändlers mit Leistungen, Angeboten und Kontakt.',
      'edificio-canada': 'Landingpage für ein Wohngebäude in Belo Horizonte, Brasilien.',
      'pomodoro-claw': 'Pomodoro-Timer, bei dem jede beendete Sitzung ein Sammelstück bringt.',
      'tree-ascension': 'Idle-Tower-Defense-Spiel auf Canvas, direkt im Browser spielbar.',
      savana: 'Tierbedarf-Shop als Studie in zwei Sprachen, mit Warenkorb und globalem State.',
      'breath-natural':
        'Pflanzenshop als Studie mit Warenkorb, Übersetzungen und Daten aus einer API.',
      'food-hut': 'Landingpage für Essenslieferung, eine Studie nach einem Figma-Design.',
      ambrosia:
        'Interaktiver Artikel über eine Apfelsorte, in Rust geschrieben und zu WebAssembly kompiliert.',
    },
  },
  career: {
    title: 'Beruflicher',
    subtitle: 'Werdegang',
    present: 'Aktuell',
    timeline: [
      {
        id: 1,
        period: 'Jul 2025 — Heute',
        company: 'Consir Informática',
        role: 'Frontend Engineer',
        desc: 'Migration eines internen Altsystems zu Vue 3 und TypeScript, mit Pinia und PWA. Ich nutze täglich KI-Agenten, abgesichert durch Tests und CI.',
        tags: ['Vue 3', 'TypeScript', 'Pinia', 'PWA'],
      },
      {
        id: 3,
        period: 'Jan 2025 — Jul 2025',
        company: 'Freelance',
        role: 'Frontend Consultant',
        desc: 'Websites und Tools für Kunden wie Itu Pneus und RvOne, mit Blick auf Performance und SEO.',
        tags: ['Next.js 15', 'SEO', 'Consultancy'],
      },
      {
        id: 4,
        period: 'Okt 2021 — Dez 2024',
        company: 'Labi9 Tecnologia',
        role: 'Frontend Entwickler',
        desc: '3+ Jahre im Fintech-Ökosystem. Komplexe Interface-Entwicklung mit React, Qwik und Nuxt.',
        tags: ['React', 'Nuxt', 'Fintech'],
      },
      {
        id: 5,
        period: '2019',
        company: 'SIALOG Software',
        role: 'Tech-Praktikant',
        desc: 'Grundlagen in Ruby on Rails und JasperReports für Logistik.',
        tags: ['Ruby on Rails', 'Git'],
      },
    ],
  },
  certs: {
    title: 'Anerkennung',
    subtitle: 'und Zertifizierungen',
    proficiency: 'Englischkenntnisse',
    certificate: 'EF SET Zertifikat',
    level: 'C1 Fortgeschritten',
  },
  cta: {
    title: 'Verbessern Sie Ihr',
    subtitle: 'digitales Produkt',
    desc: 'Haben Sie eine Stelle oder ein Projekt? Sagen Sie mir, was Sie brauchen, und ich antworte, wie ich helfen kann.',
    button: 'E-Mail senden',
    whatsapp: 'WhatsApp',
    whatsappMessage:
      'Hallo Ricardo, ich habe Ihr Portfolio gesehen und würde gern über eine Stelle oder ein Projekt sprechen.',
  },
  footer: {
    rights: 'Alle Rechte vorbehalten.',
    links: 'Footer-Links',
    github: 'GitHub-Profil besuchen',
    scrollTop: 'Zum Seitenanfang scrollen',
  },
}

export default translation
