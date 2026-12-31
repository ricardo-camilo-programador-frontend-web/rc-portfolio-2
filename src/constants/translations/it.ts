import type { TranslationContent } from '../translation-types'

const translation: TranslationContent = {
  seo: {
    title: 'Ricardo Camilo | Ingegnere Frontend · Vue 3 & TypeScript',
    desc: 'Sviluppatore frontend con oltre 5 anni in Vue.js, React e TypeScript. Modernizzo sistemi legacy e consegno in fretta con IA, test e code review. Aperto a lavoro da remoto e freelance.',
  },
  errorBoundary: { title: 'Qualcosa è andato storto.', retry: 'Riprova' },
  nav: {
    work: 'Portfolio',
    about: 'Chi sono',
    services: 'Servizi',
    career: 'Carriera',
    contact: 'Contatti',
    menu: 'Menu',
  },
  a11y: {
    skipToContent: 'Vai al contenuto principale',
    selectLanguage: 'Seleziona lingua',
    languageSelection: 'Selezione lingua',
  },
  hero: {
    title: 'Ingegnere Frontend',
    subtitle: 'Vue.js & TypeScript',
    desc: 'Creo interfacce con Vue.js, React e TypeScript da più di 5 anni. Fuori dal lavoro sviluppo DIA, un mio prodotto in Ruby on Rails, dal database allo schermo.',
    cta: 'Parliamo',
    badge: 'Aperto a lavoro da remoto e freelance',
  },
  about: {
    quote: 'Mi piace consegnare cose che funzionano e che qualcun altro può mantenere.',
    bio: 'Sono Ricardo Camilo, dev frontend da più di 5 anni con Vue.js, React e TypeScript. Al lavoro sto portando un sistema legacy a Vue 3. Fuori dal lavoro tengo online DIA, un mio prodotto fatto con Ruby on Rails e PostgreSQL.',
    details:
      'Uso agenti di IA ogni giorno per guadagnare tempo, ma tutto ciò che va in produzione passa da me: lo leggo, lo testo e rispondo del risultato.',
    stats: { exp: '5+ anni', projects: '20+', eng: 'Inglese C1' },
    statsLabels: { exp: 'Esperienza', projects: 'Progetti', eng: 'Competenza' },
    portraitAlt: 'Ritratto di Ricardo Camilo',
  },
  services: {
    s1: {
      title: 'Migrazione a Vue 3 e TypeScript',
      desc: 'Prendo sistemi vecchi in Vue 2 o jQuery e li porto a Vue 3 e TypeScript un passo alla volta, senza rompere quello che già funziona.',
    },
    s2: {
      title: 'Strumenti interni su misura',
      desc: 'Se il tuo team vive di fogli di calcolo e lavoro manuale, creo un sistema semplice che lo risolve.',
    },
    s3: {
      title: 'Siti veloci con SEO',
      desc: 'Landing page e siti in Next.js o Nuxt che si caricano in fretta e compaiono su Google.',
    },
  },
  skills: { title: 'Tecnologie', subtitle: '& Strumenti' },
  work: {
    title: 'Lavori',
    subtitle: 'Selezionati',
    viewAll: 'Vedi GitHub completo',
    viewProject: 'Vedi Progetto',
    viewFullSize: 'Vedi dimensione intera',
    projectCategory: 'Categoria del progetto',
    featured: 'Progetto principale',
    studies: 'Progetti di studio',
    projects: {
      dia: "Il mio progetto principale. Un diario dei sogni con una community, privato per impostazione predefinita, che mostra come si collegano i sogni e offre riflessioni con IA. L'ho fatto con Ruby on Rails e PostgreSQL, con test e CI.",
      'itu-pneus': 'Sito di un negozio di pneumatici, con servizi, offerte e contatti.',
      'edificio-canada': 'Landing page di un edificio residenziale a Belo Horizonte, in Brasile.',
      'pomodoro-claw':
        'Timer Pomodoro in cui ogni sessione completata regala un oggetto da collezione.',
      'tree-ascension': 'Gioco idle di tower defense in Canvas, giocabile nel browser.',
      savana: 'Studio di un negozio per animali in due lingue, con carrello e stato globale.',
      'breath-natural': "Studio di un negozio di piante con carrello, traduzioni e dati da un'API.",
      'food-hut': 'Landing page di consegna di cibo, uno studio basato su un design Figma.',
      ambrosia:
        'Articolo interattivo su una varietà di mela, scritto in Rust e compilato in WebAssembly.',
    },
  },
  career: {
    title: 'Carriera',
    subtitle: 'Professionale',
    present: 'Attualmente',
    timeline: [
      {
        id: 1,
        period: 'Lug 2025 — Presente',
        company: 'Consir Informática',
        role: 'Ingegnere Frontend',
        desc: 'Sto migrando un sistema legacy a Vue 3 e TypeScript, con Pinia e PWA, e mi occupo delle correzioni che toccano front-end e API. Uso agenti di IA ogni giorno, con test e code review in ogni consegna.',
        tags: ['Vue 3', 'TypeScript', 'Pinia', 'PWA'],
      },
      {
        id: 3,
        period: 'Gen 2025 — Lug 2025',
        company: 'Freelance',
        role: 'Consulente Frontend',
        desc: 'Siti e strumenti per clienti come Itu Pneus e RvOne, con attenzione a prestazioni e SEO.',
        tags: ['Next.js 15', 'SEO', 'Consulenza'],
      },
      {
        id: 4,
        period: 'Ott 2021 — Dic 2024',
        company: 'Labi9 Tecnologia',
        role: 'Sviluppatore Frontend',
        desc: "3+ anni nell'ecosistema fintech. Sviluppo di interfacce complesse con React, Qwik e Nuxt.",
        tags: ['React', 'Nuxt', 'Fintech'],
      },
      {
        id: 5,
        period: '2019',
        company: 'SIALOG Software',
        role: 'Tirocinante Tecnico',
        desc: 'Fondamenti in Ruby on Rails e JasperReports per la logistica.',
        tags: ['Ruby on Rails', 'Git'],
      },
    ],
  },
  certs: {
    title: 'Riconoscimenti',
    subtitle: 'e certificazioni',
    proficiency: 'Competenza in inglese',
    certificate: 'Certificato EF SET',
    level: 'C1 Avanzato',
  },
  cta: {
    title: 'Hai un progetto',
    subtitle: 'in mente?',
    desc: 'Dimmi di cosa hai bisogno, un posto di lavoro o un progetto freelance, e ti rispondo come posso aiutarti.',
    button: 'Inviami email',
    whatsapp: 'WhatsApp',
    whatsappMessage:
      'Ciao Ricardo! Ho visto il tuo portfolio e vorrei parlare di una posizione o di un progetto.',
  },
  footer: {
    rights: 'Tutti i diritti riservati.',
    links: 'Link footer',
    github: 'Visita il profilo GitHub',
    scrollTop: 'Torna in cima alla pagina',
  },
}

export default translation
