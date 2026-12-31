import type { TranslationContent } from '../translation-types'

const translation: TranslationContent = {
  seo: {
    title: 'Ricardo Camilo | Ingeniero Frontend · Vue 3 & TypeScript',
    desc: 'Ingeniero frontend, 5+ años en Vue.js, React y TypeScript. Modernizo sistemas heredados y entrego rápido con IA, pruebas y revisión de código. Abierto a remoto y freelance.',
  },
  errorBoundary: { title: 'Algo salió mal.', retry: 'Intentar de nuevo' },
  nav: {
    work: 'Portafolio',
    about: 'Sobre mí',
    services: 'Servicios',
    career: 'Trayectoria',
    contact: 'Contacto',
    menu: 'Menú',
  },
  a11y: {
    skipToContent: 'Saltar al contenido principal',
    selectLanguage: 'Seleccionar idioma',
    languageSelection: 'Selección de idioma',
  },
  hero: {
    title: 'Ingeniero Frontend',
    subtitle: 'Vue.js & TypeScript',
    desc: 'Hago interfaces con Vue.js, React y TypeScript desde hace más de 5 años. Fuera del trabajo construyo DIA, un producto mío en Ruby on Rails, de la base de datos a la pantalla.',
    cta: 'Hablemos',
    badge: 'Abierto a empleo remoto y freelance',
  },
  about: {
    quote: 'Me gusta entregar cosas que funcionan y que otra persona puede mantener.',
    bio: 'Soy Ricardo Camilo, dev frontend desde hace más de 5 años con Vue.js, React y TypeScript. En el trabajo estoy pasando un sistema heredado a Vue 3. Fuera de él, mantengo DIA en línea, un producto mío hecho con Ruby on Rails y PostgreSQL.',
    details:
      'Uso agentes de IA todos los días para ganar tiempo, pero todo lo que llega a producción pasa por mí: lo leo, lo pruebo y respondo por el resultado.',
    stats: { exp: '5+ años', projects: '20+', eng: 'Inglés C1' },
    statsLabels: { exp: 'Experiencia', projects: 'Proyectos', eng: 'Dominio' },
    portraitAlt: 'Retrato de Ricardo Camilo',
  },
  services: {
    s1: {
      title: 'Migración a Vue 3 y TypeScript',
      desc: 'Tomo sistemas antiguos en Vue 2 o jQuery y los paso a Vue 3 y TypeScript poco a poco, sin romper lo que ya funciona.',
    },
    s2: {
      title: 'Herramientas internas a medida',
      desc: 'Si tu equipo vive de hojas de cálculo y trabajo manual, hago un sistema simple que lo resuelve.',
    },
    s3: {
      title: 'Sitios rápidos con SEO',
      desc: 'Landing pages y sitios en Next.js o Nuxt que cargan rápido y aparecen en Google.',
    },
  },
  skills: { title: 'Tecnologías', subtitle: '& Herramientas' },
  work: {
    title: 'Trabajos',
    subtitle: 'Seleccionados',
    viewAll: 'Ver GitHub completo',
    viewProject: 'Ver Proyecto',
    viewFullSize: 'Ver tamaño completo',
    projectCategory: 'Categoría del proyecto',
    featured: 'Proyecto principal',
    studies: 'Proyectos de estudio',
    projects: {
      dia: 'Mi proyecto principal. Es un diario de sueños con comunidad, privado por defecto, que muestra cómo se conectan los sueños y ofrece reflexiones con IA. Lo hice con Ruby on Rails y PostgreSQL, con pruebas y CI.',
      'itu-pneus': 'Sitio de una tienda de neumáticos, con servicios, ofertas y contacto.',
      'edificio-canada': 'Landing page de un edificio residencial en Belo Horizonte, Brasil.',
      'pomodoro-claw':
        'Temporizador Pomodoro donde cada sesión completada da un objeto coleccionable.',
      'tree-ascension': 'Juego idle de defensa de torres en Canvas, jugable en el navegador.',
      savana: 'Estudio de tienda de mascotas en dos idiomas, con carrito y estado global.',
      'breath-natural':
        'Estudio de tienda de plantas con carrito, traducciones y datos de una API.',
      'food-hut': 'Landing page de comida a domicilio, un estudio basado en un diseño de Figma.',
      ambrosia:
        'Artículo interactivo sobre una variedad de manzana, escrito en Rust y compilado a WebAssembly.',
    },
  },
  career: {
    title: 'Trayectoria',
    subtitle: 'Profesional',
    present: 'Actualmente',
    timeline: [
      {
        id: 1,
        period: 'Jul 2025 — Presente',
        company: 'Consir Informática',
        role: 'Ingeniero Frontend',
        desc: 'Migro un sistema heredado a Vue 3 y TypeScript, con Pinia y PWA, y me encargo de correcciones que pasan por el front y la API. Uso agentes de IA a diario, con pruebas y code review en cada entrega.',
        tags: ['Vue 3', 'TypeScript', 'Pinia', 'PWA'],
      },
      {
        id: 3,
        period: 'Ene 2025 — Jul 2025',
        company: 'Freelance',
        role: 'Consultor Frontend',
        desc: 'Sitios y herramientas para clientes como Itu Pneus y RvOne, cuidando el rendimiento y el SEO.',
        tags: ['Next.js 15', 'SEO', 'Consultoría'],
      },
      {
        id: 4,
        period: 'Oct 2021 — Dic 2024',
        company: 'Labi9 Tecnologia',
        role: 'Desarrollador Frontend',
        desc: '3+ años en el ecosistema fintech. Desarrollo de interfaces complejas con React, Qwik y Nuxt.',
        tags: ['React', 'Nuxt', 'Fintech'],
      },
      {
        id: 5,
        period: '2019',
        company: 'SIALOG Software',
        role: 'Pasante Técnico',
        desc: 'Fundamentos en Ruby on Rails y JasperReports para logística.',
        tags: ['Ruby on Rails', 'Git'],
      },
    ],
  },
  certs: {
    title: 'Reconocimiento',
    subtitle: 'y certificaciones',
    proficiency: 'Competencia en inglés',
    certificate: 'Certificado EF SET',
    level: 'C1 Avanzado',
  },
  cta: {
    title: '¿Tienes un proyecto',
    subtitle: 'en mente?',
    desc: 'Cuéntame qué necesitas, sea una vacante o un freelance, y te respondo cómo puedo ayudar.',
    button: 'Enviar correo',
    whatsapp: 'Escríbeme por WhatsApp',
    whatsappMessage:
      'Hola, Ricardo. Vi tu portafolio y me gustaría hablar sobre una vacante o un proyecto.',
  },
  footer: {
    rights: 'Todos los derechos reservados.',
    links: 'Enlaces del pie de página',
    github: 'Visitar perfil de GitHub',
    scrollTop: 'Volver al inicio de la página',
  },
}

export default translation
