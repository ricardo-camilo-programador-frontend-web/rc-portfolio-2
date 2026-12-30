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
    desc: 'Más de 5 años creando interfaces con Vue.js, React y TypeScript. Ahora avanzo hacia el full stack construyendo DIA, mi propio producto.',
    cta: 'Iniciar conversación',
    badge: 'Abierto a empleo remoto y freelance',
  },
  about: {
    quote: 'Un buen trabajo se prueba, se revisa y se entrega.',
    bio: 'Soy Ricardo Camilo, desarrollador frontend con más de 5 años de experiencia en Vue.js, React y TypeScript. Modernizo sistemas heredados y hoy amplío hacia el full stack con DIA, un producto en Ruby on Rails y PostgreSQL que construí y mantengo en producción.',
    details:
      'Uso agentes de IA para entregar más rápido, y reviso, pruebo y respondo por cada línea que llega a producción.',
    stats: { exp: '5+ años', projects: '20+', eng: 'Inglés C1' },
    statsLabels: { exp: 'Experiencia', projects: 'Proyectos', eng: 'Dominio' },
    portraitAlt: 'Retrato de Ricardo Camilo',
  },
  services: {
    s1: {
      title: 'Desarrollo Vue.js y React',
      desc: 'Aplicaciones robustas con Vue 3, Next.js y Nuxt. Código limpio, probado y listo para escalar.',
    },
    s2: {
      title: 'Modernización de sistemas heredados',
      desc: 'Experiencia en migración de sistemas heredados a stacks modernos como Vue 3 y TypeScript.',
    },
    s3: {
      title: 'Rendimiento y SEO',
      desc: 'Páginas rápidas, accesibles y fáciles de encontrar en los buscadores.',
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
    projects: {
      dia: 'Mi proyecto principal: un diario y una comunidad de sueños, privado por defecto. Muestra las conexiones entre los sueños y ofrece reflexiones con IA. Hecho con Ruby on Rails y PostgreSQL, con pruebas automatizadas y CI.',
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
        period: 'Nov 2025 — Presente',
        company: 'Consir Informática',
        role: 'Ingeniero Frontend',
        desc: 'Migración de un sistema interno heredado a Vue 3 y TypeScript, con Pinia y PWA. Uso agentes de IA a diario, con el apoyo de pruebas y CI.',
        tags: ['Vue 3', 'TypeScript', 'Pinia', 'PWA'],
      },
      {
        id: 2,
        period: 'Jul 2025 — Nov 2025',
        company: 'Consir Informática',
        role: 'Ingeniero Frontend Mid',
        desc: 'Desarrollo y mantenimiento de sistemas empresariales con Vue.js y TypeScript.',
        tags: ['Vue.js', 'TypeScript', 'Enterprise'],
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
    title: 'Mejora tu',
    subtitle: 'Producto digital',
    desc: '¿Tienes una vacante o un proyecto? Cuéntame qué necesitas y te respondo cómo puedo ayudar.',
    button: 'Enviar correo',
    whatsapp: 'WhatsApp',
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
