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
    desc: 'Faço interfaces com Vue.js, React e TypeScript há mais de 5 anos. Fora do trabalho, construo o DIA, um produto meu em Ruby on Rails, do banco de dados à tela.',
    cta: 'Vamos conversar',
    badge: 'Aberto a vaga remota e freela',
  },
  about: {
    quote: 'Gosto de entregar o que funciona e que outra pessoa consegue manter.',
    bio: 'Sou o Ricardo Camilo, dev frontend há mais de 5 anos, com Vue.js, React e TypeScript. No trabalho, estou levando um sistema legado para Vue 3. Fora dele, mantenho o DIA no ar, um produto meu feito em Ruby on Rails e PostgreSQL.',
    details:
      'Uso agentes de IA todo dia para ganhar tempo, mas tudo que vai para produção passa por mim: eu leio, testo e respondo pelo resultado.',
    stats: { exp: '5+ Anos', projects: '20+', eng: 'Inglês C1' },
    statsLabels: { exp: 'Experiência', projects: 'Projetos', eng: 'Proficiência' },
    portraitAlt: 'Retrato de Ricardo Camilo',
  },
  services: {
    s1: {
      title: 'Migração para Vue 3 e TypeScript',
      desc: 'Pego sistemas antigos em Vue 2 ou jQuery e passo para Vue 3 e TypeScript aos poucos, sem quebrar o que já funciona.',
    },
    s2: {
      title: 'Ferramentas internas sob medida',
      desc: 'Se a sua equipe vive de planilha e trabalho manual, eu faço um sistema simples que resolve isso.',
    },
    s3: {
      title: 'Sites rápidos com SEO',
      desc: 'Landing pages e sites em Next.js ou Nuxt que abrem rápido e aparecem no Google.',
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
    studies: 'Projetos de estudo',
    projects: {
      dia: 'Meu projeto principal. É um diário de sonhos com comunidade, privado por padrão, que mostra as conexões entre os sonhos e traz reflexões com IA. Fiz com Ruby on Rails e PostgreSQL, com testes e CI.',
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
        period: 'Jul 2025 — Presente',
        company: 'Consir Informática',
        role: 'Frontend Engineer',
        desc: 'Migro um sistema legado para Vue 3 e TypeScript, com Pinia e PWA, e cuido de correções que passam pelo front e pela API. Uso agentes de IA no dia a dia, com teste e code review em cada entrega.',
        tags: ['Vue 3', 'TypeScript', 'Pinia', 'PWA'],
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
    title: 'Tem um projeto',
    subtitle: 'em mente?',
    desc: 'Me conta o que você precisa, seja vaga ou freela, que eu respondo dizendo como posso ajudar.',
    button: 'Mandar e-mail',
    whatsapp: 'Chamar no WhatsApp',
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
