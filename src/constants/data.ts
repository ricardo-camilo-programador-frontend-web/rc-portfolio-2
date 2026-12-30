import type { FeaturedProject, Project } from '../types'

export const FEATURED_PROJECT: FeaturedProject = {
  id: 'dia',
  title: 'DIA — Dreams In Abyss',
  category: 'Full Stack',
  image: '/projects/dia-home.webp',
  gallery: ['/projects/dia-mapa.webp', '/projects/dia-sonhadores.webp'],
  tags: ['Ruby on Rails', 'PostgreSQL', 'Hotwire', 'Tailwind', 'RSpec', 'CI', 'Railway'],
  link: 'https://dreams-in-abyss.up.railway.app/conexoes',
  year: '2026',
}

export const PROJECTS: Array<Project> = [
  {
    id: 'itu-pneus',
    title: 'Itu Pneus',
    category: 'Next.js',
    image: '/projects/itu-pneus.webp',
    tags: ['Next.js', 'Freelance'],
    link: 'https://itu-pneus-freelance.netlify.app',
    year: '2025',
  },
  {
    id: 'edificio-canada',
    title: 'Edifício Canadá',
    category: 'Next.js',
    image: '/projects/edificio-canada.webp',
    tags: ['Next.js', 'SEO', 'Freelance'],
    link: 'https://edificio-canada-freelance-langing.netlify.app/',
    year: '2025',
  },
  {
    id: 'pomodoro-claw',
    title: 'Pomodoro Claw',
    category: 'PWA',
    image: '/projects/pomodoro-claw.webp',
    tags: ['React', 'TypeScript', 'PWA'],
    link: 'https://pomodoro-claw.netlify.app',
    year: '2026',
  },
  {
    id: 'tree-ascension',
    title: 'Tree Ascension',
    category: 'React',
    image: '/projects/tree-ascension.webp',
    tags: ['React', 'TypeScript', 'Canvas'],
    link: 'https://rc-tree-ascension.netlify.app',
    year: '2026',
  },
  {
    id: 'savana',
    title: 'Savana Pet Shop',
    category: 'Vue',
    image: '/projects/savana-pet-shop.webp',
    tags: ['Nuxt 4', 'Pinia', 'i18n', 'Study'],
    link: 'https://savana-nuxtjs-chronicles-part-1.netlify.app/en',
    year: '2025',
  },
  {
    id: 'breath-natural',
    title: 'Breath Natural',
    category: 'Next.js',
    image: '/projects/breath-natural-home.webp',
    tags: ['Next.js 15', 'Tailwind', 'Study'],
    link: 'https://breath-natural-nextjs-chronicles.netlify.app',
    year: '2025',
  },
  // Os itens abaixo só aparecem ao rolar: Projects revela a lista aos poucos.
  {
    id: 'food-hut',
    title: 'Food Hut',
    category: 'Angular',
    image: '/projects/food-hut-home.webp',
    tags: ['Angular', 'PWA', 'Tailwind', 'Study'],
    link: 'https://food-hut-angular-chronicles-1.netlify.app/',
    year: '2025',
  },
  {
    id: 'ambrosia',
    title: 'Ambrosia',
    category: 'WebAssembly',
    image: '/projects/ambrosia.webp',
    tags: ['Rust', 'Yew', 'WebAssembly', 'Study'],
    link: 'https://rc-ambrosia-yew.netlify.app',
    year: '2026',
  },
]

export const USER_PHOTO = '/images/ricardo-camilo-portfolio-hero.webp'
