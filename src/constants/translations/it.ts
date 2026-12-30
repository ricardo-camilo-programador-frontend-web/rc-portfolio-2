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
    desc: 'Oltre 5 anni a creare interfacce con Vue.js, React e TypeScript. Ora cresco verso il full stack costruendo DIA, il mio prodotto.',
    cta: 'Parliamo',
    badge: 'Aperto a lavoro da remoto e freelance',
  },
  about: {
    quote: 'Un buon lavoro è testato, revisionato e consegnato.',
    bio: 'Sono Ricardo Camilo, sviluppatore frontend con oltre 5 anni di esperienza in Vue.js, React e TypeScript. Modernizzo sistemi legacy e mi sto espandendo verso il full stack con DIA, un prodotto in Ruby on Rails e PostgreSQL che ho costruito e gestisco in produzione.',
    details:
      'Uso agenti IA per consegnare più in fretta, e rivedo, testo e rispondo di ogni riga che va in produzione.',
    stats: { exp: '5+ anni', projects: '20+', eng: 'Inglese C1' },
    statsLabels: { exp: 'Esperienza', projects: 'Progetti', eng: 'Competenza' },
    portraitAlt: 'Ritratto di Ricardo Camilo',
  },
  services: {
    s1: {
      title: 'Sviluppo Vue.js e React',
      desc: 'Applicazioni robuste con Vue 3, Next.js e Nuxt. Codice pulito, testato e pronto per scalare.',
    },
    s2: {
      title: 'Modernizzazione sistemi legacy',
      desc: 'Competenza nella migrazione di sistemi legacy a stack moderni come Vue 3 e TypeScript.',
    },
    s3: {
      title: 'Prestazioni e SEO',
      desc: 'Pagine veloci, accessibili e facili da trovare nei motori di ricerca.',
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
    projects: {
      dia: "Il mio progetto principale: un diario e una comunità di sogni, privato per impostazione predefinita. Mostra le connessioni tra i sogni e offre riflessioni con l'IA. Realizzato con Ruby on Rails e PostgreSQL, con test automatizzati e CI.",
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
        period: 'Nov 2025 — Presente',
        company: 'Consir Informática',
        role: 'Ingegnere Frontend',
        desc: 'Migrazione di un sistema interno legacy a Vue 3 e TypeScript, con Pinia e PWA. Uso agenti IA ogni giorno, con il supporto di test e CI.',
        tags: ['Vue 3', 'TypeScript', 'Pinia', 'PWA'],
      },
      {
        id: 2,
        period: 'Lug 2025 — Nov 2025',
        company: 'Consir Informática',
        role: 'Ingegnere Frontend Mid',
        desc: 'Sviluppo e manutenzione di sistemi aziendali con Vue.js e TypeScript.',
        tags: ['Vue.js', 'TypeScript', 'Enterprise'],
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
    title: 'Migliora il tuo',
    subtitle: 'Prodotto digitale',
    desc: 'Hai una posizione aperta o un progetto? Dimmi di cosa hai bisogno e ti rispondo come posso aiutare.',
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
