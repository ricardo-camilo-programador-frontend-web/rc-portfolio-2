import type { TranslationContent } from '../translation-types'

const translation: TranslationContent = {
  seo: {
    title: 'Рикардо Камило | Фронтенд-инженер · Vue 3 & TypeScript',
    desc: 'Фронтенд-разработчик с опытом более 5 лет в Vue.js, React и TypeScript. Модернизирую legacy-системы и быстро доставляю результат с ИИ, тестами и код-ревью. Открыт для удалённой работы и фриланса.',
  },
  errorBoundary: { title: 'Что-то пошло не так.', retry: 'Попробовать снова' },
  nav: {
    work: 'Портфолио',
    about: 'Обо мне',
    services: 'Услуги',
    career: 'Карьера',
    contact: 'Контакты',
    menu: 'Меню',
  },
  a11y: {
    skipToContent: 'Перейти к основному содержимому',
    selectLanguage: 'Выбрать язык',
    languageSelection: 'Выбор языка',
  },
  hero: {
    title: 'Фронтенд-инженер',
    subtitle: 'Vue.js & TypeScript',
    desc: 'Более 5 лет создаю интерфейсы на Vue.js, React и TypeScript. Сейчас расту в сторону full stack, разрабатывая собственный продукт DIA.',
    cta: 'Связаться',
    badge: 'Открыт для удалённой работы и фриланса',
  },
  about: {
    quote: 'Хорошая работа протестирована, проверена и сдана.',
    bio: 'Я Рикардо Камило, фронтенд-разработчик с опытом более 5 лет в Vue.js, React и TypeScript. Модернизирую legacy-системы и расширяюсь до full stack с DIA, продуктом на Ruby on Rails и PostgreSQL, который я создал и поддерживаю в продакшене.',
    details:
      'Использую ИИ-агентов, чтобы работать быстрее, а каждую строку, которая уходит в продакшен, сам проверяю, тестирую и отвечаю за неё.',
    stats: { exp: '5+ лет', projects: '20+', eng: 'Английский C1' },
    statsLabels: { exp: 'Опыт', projects: 'Проекты', eng: 'Владение' },
    portraitAlt: 'Портрет Рикардо Камило',
  },
  services: {
    s1: {
      title: 'Разработка на Vue.js и React',
      desc: 'Надежные приложения на Vue 3, Next.js и Nuxt. Чистый код, протестирован и готов к масштабированию.',
    },
    s2: {
      title: 'Модернизация устаревших систем',
      desc: 'Экспертиза в миграции устаревших систем на современные стеки, такие как Vue 3 и TypeScript.',
    },
    s3: {
      title: 'Производительность и SEO',
      desc: 'Быстрые, доступные страницы, которые легко найти в поисковиках.',
    },
  },
  skills: { title: 'Технологии', subtitle: 'и инструменты' },
  work: {
    title: 'Избранные',
    subtitle: 'работы',
    viewAll: 'Посмотреть полный GitHub',
    viewProject: 'Посмотреть проект',
    viewFullSize: 'Полный размер',
    projectCategory: 'Категория проекта',
    featured: 'Главный проект',
    projects: {
      dia: 'Мой главный проект: дневник и сообщество снов, приватный по умолчанию. Показывает связи между снами и предлагает размышления с помощью ИИ. Сделан на Ruby on Rails и PostgreSQL, с автотестами и CI.',
      'itu-pneus': 'Сайт шинного магазина с услугами, предложениями и контактами.',
      'edificio-canada': 'Лендинг жилого дома в Белу-Оризонти, Бразилия.',
      'pomodoro-claw':
        'Таймер Pomodoro, где каждая завершённая сессия приносит коллекционный предмет.',
      'tree-ascension': 'Idle-игра в жанре tower defense на Canvas, играть можно в браузере.',
      savana: 'Учебный зоомагазин на двух языках, с корзиной и глобальным состоянием.',
      'breath-natural': 'Учебный магазин растений с корзиной, переводами и данными из API.',
      'food-hut': 'Лендинг доставки еды, учебный проект по дизайну из Figma.',
      ambrosia:
        'Интерактивная статья о сорте яблок, написанная на Rust и скомпилированная в WebAssembly.',
    },
  },
  career: {
    title: 'Профессиональная',
    subtitle: 'карьера',
    present: 'Сейчас',
    timeline: [
      {
        id: 1,
        period: 'Ноябрь 2025 — Настоящее время',
        company: 'Consir Informática',
        role: 'Frontend Engineer',
        desc: 'Перевод старой внутренней системы на Vue 3 и TypeScript, с Pinia и PWA. Ежедневно использую ИИ-агентов, опираясь на тесты и CI.',
        tags: ['Vue 3', 'TypeScript', 'Pinia', 'PWA'],
      },
      {
        id: 2,
        period: 'Июль 2025 — Ноябрь 2025',
        company: 'Consir Informática',
        role: 'Frontend Engineer Middle',
        desc: 'Разработка и поддержка корпоративных систем на Vue.js и TypeScript.',
        tags: ['Vue.js', 'TypeScript', 'Enterprise'],
      },
      {
        id: 3,
        period: 'Январь 2025 — Июль 2025',
        company: 'Freelance',
        role: 'Frontend консультант',
        desc: 'Сайты и инструменты для клиентов, таких как Itu Pneus и RvOne, с вниманием к производительности и SEO.',
        tags: ['Next.js 15', 'SEO', 'Консалтинг'],
      },
      {
        id: 4,
        period: 'Октябрь 2021 — Декабрь 2024',
        company: 'Labi9 Tecnologia',
        role: 'Frontend разработчик',
        desc: '3+ года в экосистеме финтеха. Разработка сложных интерфейсов с React, Qwik и Nuxt.',
        tags: ['React', 'Nuxt', 'Fintech'],
      },
      {
        id: 5,
        period: '2019',
        company: 'SIALOG Software',
        role: 'Технический стажёр',
        desc: 'Основы Ruby on Rails и JasperReports для логистики.',
        tags: ['Ruby on Rails', 'Git'],
      },
    ],
  },
  certs: {
    title: 'Признание',
    subtitle: 'и сертификаты',
    proficiency: 'Владение английским',
    certificate: 'Сертификат EF SET',
    level: 'C1 Продвинутый',
  },
  cta: {
    title: 'Улучшите ваш',
    subtitle: 'цифровой продукт',
    desc: 'Есть вакансия или проект? Расскажите, что вам нужно, и я отвечу, чем могу помочь.',
    button: 'Написать мне',
    whatsapp: 'WhatsApp',
    whatsappMessage:
      'Здравствуйте, Рикардо! Хотелось бы обсудить вакансию или проект после просмотра вашего портфолио.',
  },
  footer: {
    rights: 'Все права защищены.',
    links: 'Ссылки в футере',
    github: 'Посетить профиль GitHub',
    scrollTop: 'Прокрутить к началу страницы',
  },
}

export default translation
