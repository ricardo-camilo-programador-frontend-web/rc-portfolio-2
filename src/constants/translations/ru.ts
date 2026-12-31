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
    desc: 'Больше 5 лет делаю интерфейсы на Vue.js, React и TypeScript. В свободное время развиваю DIA, свой продукт на Ruby on Rails, от базы данных до экрана.',
    cta: 'Связаться',
    badge: 'Открыт для удалённой работы и фриланса',
  },
  about: {
    quote: 'Люблю сдавать то, что работает и что сможет поддерживать другой человек.',
    bio: 'Я Рикардо Камило, фронтенд-разработчик с опытом больше 5 лет в Vue.js, React и TypeScript. На работе перевожу легаси-систему на Vue 3. В свободное время поддерживаю DIA, свой продукт на Ruby on Rails и PostgreSQL.',
    details:
      'Каждый день использую ИИ-агентов, чтобы экономить время, но всё, что уходит в продакшен, проходит через меня: я читаю, тестирую и отвечаю за результат.',
    stats: { exp: '5+ лет', projects: '20+', eng: 'Английский C1' },
    statsLabels: { exp: 'Опыт', projects: 'Проекты', eng: 'Владение' },
    portraitAlt: 'Портрет Рикардо Камило',
  },
  services: {
    s1: {
      title: 'Миграция на Vue 3 и TypeScript',
      desc: 'Беру старые системы на Vue 2 или jQuery и постепенно перевожу их на Vue 3 и TypeScript, не ломая то, что уже работает.',
    },
    s2: {
      title: 'Внутренние инструменты под задачу',
      desc: 'Если ваша команда живёт в таблицах и ручной работе, я сделаю простую систему, которая это решит.',
    },
    s3: {
      title: 'Быстрые сайты с SEO',
      desc: 'Лендинги и сайты на Next.js или Nuxt, которые быстро грузятся и находятся в Google.',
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
    studies: 'Учебные проекты',
    projects: {
      dia: 'Мой главный проект. Дневник снов с сообществом, приватный по умолчанию: показывает связи между снами и предлагает размышления от ИИ. Сделан на Ruby on Rails и PostgreSQL, с тестами и CI.',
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
        period: 'Июль 2025 — Настоящее время',
        company: 'Consir Informática',
        role: 'Frontend Engineer',
        desc: 'Перевожу легаси-систему на Vue 3 и TypeScript, с Pinia и PWA, и занимаюсь исправлениями, которые затрагивают фронтенд и API. Каждый день использую ИИ-агентов, с тестами и code review в каждой поставке.',
        tags: ['Vue 3', 'TypeScript', 'Pinia', 'PWA'],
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
    title: 'Есть проект',
    subtitle: 'на примете?',
    desc: 'Расскажите, что вам нужно, вакансия или фриланс-проект, и я отвечу, чем могу помочь.',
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
