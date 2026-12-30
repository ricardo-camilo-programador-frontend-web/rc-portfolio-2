import type { TranslationContent } from '../translation-types'

const translation: TranslationContent = {
  seo: {
    title: 'Ricardo Camilo | Engenheiro Frontend · Vue 3 & TypeScript',
    desc: 'Engenheiro frontend, 5+ anos em Vue.js, React e TypeScript. Modernizo sistemas legados e entrego rápido com IA, testes e revisão de código. Aberto a vagas remotas e freela.',
  },
  errorBoundary: { title: 'Algo deu errado.', retry: 'Tentar novamente' },
  nav: {
    work: 'Portfolio',
    about: 'Sobre',
    services: 'Serviços',
    career: 'Carreira',
    contact: 'Contato',
    menu: 'Menu',
  },
  a11y: {
    skipToContent: 'Pular para o conteúdo principal',
    selectLanguage: 'Selecionar idioma',
    languageSelection: 'Seleção de idioma',
  },
  hero: {
    title: 'Engenheiro Frontend',
    subtitle: 'Vue.js & TypeScript',
    desc: '5+ anos criando interfaces com Vue.js, React e TypeScript. Hoje avanço para o full stack construindo o DIA, meu próprio produto.',
    cta: 'Iniciar Conversa',
    badge: 'Aberto a vagas remotas e freelance',
  },
  about: {
    quote: 'Trabalho bom é testado, revisado e entregue.',
    bio: 'Sou Ricardo Camilo, desenvolvedor frontend com 5+ anos de experiência em Vue.js, React e TypeScript. Modernizo sistemas legados e hoje amplio para o full stack com o DIA, um produto em Ruby on Rails e PostgreSQL que construí e mantenho em produção.',
    details:
      'Uso agentes de IA para acelerar a entrega, e reviso, testo e respondo por cada linha que vai para produção.',
    stats: { exp: '5+ Anos', projects: '20+', eng: 'Inglês C1' },
    statsLabels: { exp: 'Experiência', projects: 'Projetos', eng: 'Proficiência' },
    portraitAlt: 'Retrato de Ricardo Camilo',
  },
  services: {
    s1: {
      title: 'Desenvolvimento Vue.js & React',
      desc: 'Aplicações robustas com Vue 3, Next.js e Nuxt. Código limpo, testado e pronto para escala.',
    },
    s2: {
      title: 'Modernização de Sistemas Legados',
      desc: 'Expertise em migrar sistemas legados para stacks modernos como Vue 3 e TypeScript.',
    },
    s3: {
      title: 'Performance & SEO',
      desc: 'Páginas rápidas, acessíveis e fáceis de encontrar nos buscadores.',
    },
  },
  skills: { title: 'Tecnologias', subtitle: '& Ferramentas' },
  work: {
    title: 'Trabalhos',
    subtitle: 'Selecionados',
    viewAll: 'Ver GitHub Completo',
    viewProject: 'Ver Projeto',
    viewFullSize: 'Ver tamanho completo',
    projectCategory: 'Categoria do projeto',
    featured: 'Projeto principal',
    projects: {
      dia: 'Meu projeto principal: um diário e uma comunidade de sonhos, privado por padrão. Mostra as conexões entre os sonhos e oferece reflexões com IA. Feito com Ruby on Rails e PostgreSQL, com testes automatizados e CI.',
      'itu-pneus': 'Site de uma loja de pneus, com serviços, ofertas e contato.',
      'edificio-canada': 'Landing page de um edifício residencial em Belo Horizonte.',
      'pomodoro-claw': 'Timer Pomodoro em que cada sessão concluída rende um item colecionável.',
      'tree-ascension': 'Jogo idle de defesa de torre em Canvas, jogável no navegador.',
      savana: 'Estudo de pet shop em dois idiomas, com carrinho e estado global.',
      'breath-natural': 'Estudo de loja de plantas com carrinho, traduções e dados de uma API.',
      'food-hut':
        'Landing page de delivery de comida, estudo feito a partir de um design no Figma.',
      ambrosia:
        'Artigo interativo sobre uma variedade de maçã, escrito em Rust e compilado para WebAssembly.',
    },
  },
  career: {
    title: 'Histórico',
    subtitle: 'Profissional',
    present: 'Atualmente',
    timeline: [
      {
        id: 1,
        period: 'Nov 2025 — Presente',
        company: 'Consir Informática',
        role: 'Frontend Engineer',
        desc: 'Migração de um sistema interno legado para Vue 3 e TypeScript, com Pinia e PWA. Uso agentes de IA no dia a dia, com apoio de testes e CI.',
        tags: ['Vue 3', 'TypeScript', 'Pinia', 'PWA'],
      },
      {
        id: 2,
        period: 'Jul 2025 — Nov 2025',
        company: 'Consir Informática',
        role: 'Pleno Frontend Engineer',
        desc: 'Desenvolvimento e manutenção de sistemas corporativos com Vue.js e TypeScript.',
        tags: ['Vue.js', 'TypeScript', 'Enterprise'],
      },
      {
        id: 3,
        period: 'Jan 2025 — Jul 2025',
        company: 'Freelance',
        role: 'Frontend Consultant',
        desc: 'Sites e ferramentas para clientes como Itu Pneus e RvOne, com atenção a performance e SEO.',
        tags: ['Next.js 15', 'SEO', 'Consultancy'],
      },
      {
        id: 4,
        period: 'Out 2021 — Dez 2024',
        company: 'Labi9 Tecnologia',
        role: 'Frontend Developer',
        desc: '3+ anos em ecossistema de fintechs. Desenvolvimento de interfaces complexas com React, Qwik e Nuxt.',
        tags: ['React', 'Nuxt', 'Fintech'],
      },
      {
        id: 5,
        period: '2019',
        company: 'SIALOG Software',
        role: 'Tech Intern',
        desc: 'Fundamentos em Ruby on Rails e JasperReports para logística.',
        tags: ['Ruby on Rails', 'Git'],
      },
    ],
  },
  certs: {
    title: 'Reconhecimento',
    subtitle: '& Certificações',
    proficiency: 'Proficiência em Inglês',
    certificate: 'Certificado EF SET',
    level: 'C1 Avançado',
  },
  cta: {
    title: 'Eleve o nível do seu',
    subtitle: 'Produto Digital',
    desc: 'Tem uma vaga ou um projeto? Conte o que você precisa e eu respondo como posso ajudar.',
    button: 'Enviar E-mail',
    whatsapp: 'Conversar no WhatsApp',
    whatsappMessage:
      'Olá, Ricardo! Vi seu portfólio e gostaria de conversar sobre uma vaga ou um projeto.',
  },
  footer: {
    rights: 'Todos os direitos reservados.',
    links: 'Links do rodapé',
    github: 'Visitar perfil no GitHub',
    scrollTop: 'Rolar para o topo da página',
  },
}

export default translation
