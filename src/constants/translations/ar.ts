import type { TranslationContent } from '../translation-types'

const translation: TranslationContent = {
  seo: {
    title: 'ريكاردو كاميلو | مهندس واجهة أمامية · Vue 3 & TypeScript',
    desc: 'مطور واجهات أمامية بخبرة تزيد عن 5 سنوات في Vue.js و React و TypeScript. أحدّث الأنظمة القديمة وأسلّم بسرعة بالذكاء الاصطناعي والاختبارات ومراجعة الكود. متاح للعمل عن بُعد والعمل الحر.',
  },
  errorBoundary: { title: 'حدث خطأ ما.', retry: 'حاول مرة أخرى' },
  nav: {
    work: 'معرض الأعمال',
    about: 'حول',
    services: 'الخدمات',
    career: 'المسار المهني',
    contact: 'اتصل بي',
    menu: 'القائمة',
  },
  a11y: {
    skipToContent: 'تخطي إلى المحتوى الرئيسي',
    selectLanguage: 'اختيار اللغة',
    languageSelection: 'اختيار اللغة',
  },
  hero: {
    title: 'مهندس واجهة أمامية',
    subtitle: 'Vue.js & TypeScript',
    desc: 'أصمم الواجهات باستخدام Vue.js وReact وTypeScript منذ أكثر من 5 سنوات. خارج العمل، أبني DIA، منتجي الخاص بـ Ruby on Rails، من قاعدة البيانات حتى الشاشة.',
    cta: 'لنتحدث',
    badge: 'متاح للعمل عن بُعد والعمل الحر',
  },
  about: {
    quote: 'أحب أن أسلّم شيئًا يعمل ويستطيع غيري صيانته.',
    bio: 'أنا Ricardo Camilo، مطوّر واجهات أمامية منذ أكثر من 5 سنوات باستخدام Vue.js وReact وTypeScript. في العمل أنقل نظامًا قديمًا إلى Vue 3. وخارج العمل أشغّل DIA، منتجي الخاص المبني بـ Ruby on Rails وPostgreSQL.',
    details:
      'أستخدم وكلاء الذكاء الاصطناعي يوميًا لتوفير الوقت، لكن كل ما يصل إلى الإنتاج يمر عبري: أقرؤه وأختبره وأتحمّل مسؤولية النتيجة.',
    stats: { exp: '5+ سنوات', projects: '20+', eng: 'إنجليزي C1' },
    statsLabels: { exp: 'الخبرة', projects: 'مشاريع', eng: 'الإتقان' },
    portraitAlt: 'صورة ريكاردو كاميلو',
  },
  services: {
    s1: {
      title: 'الترحيل إلى Vue 3 وTypeScript',
      desc: 'آخذ الأنظمة القديمة المكتوبة بـ Vue 2 أو jQuery وأنقلها إلى Vue 3 وTypeScript خطوة بخطوة، دون كسر ما يعمل بالفعل.',
    },
    s2: {
      title: 'أدوات داخلية حسب الحاجة',
      desc: 'إذا كان فريقك غارقًا في جداول البيانات والعمل اليدوي، أبني نظامًا بسيطًا يحل ذلك.',
    },
    s3: {
      title: 'مواقع سريعة ومهيأة لمحركات البحث',
      desc: 'صفحات هبوط ومواقع بـ Next.js أو Nuxt تفتح بسرعة وتظهر في Google.',
    },
  },
  skills: { title: 'التقنيات', subtitle: 'والأدوات' },
  work: {
    title: 'أعمال',
    subtitle: 'مختارة',
    viewAll: 'عرض GitHub كامل',
    viewProject: 'عرض المشروع',
    viewFullSize: 'عرض بالحجم الكامل',
    projectCategory: 'فئة المشروع',
    featured: 'المشروع الرئيسي',
    studies: 'مشاريع تعليمية',
    projects: {
      dia: 'مشروعي الرئيسي. مذكرات أحلام مع مجتمع، خاصة افتراضيًا، تُظهر الروابط بين الأحلام وتقدّم تأملات بالذكاء الاصطناعي. بنيته بـ Ruby on Rails وPostgreSQL، مع اختبارات وCI.',
      'itu-pneus': 'موقع لمتجر إطارات، يعرض الخدمات والعروض وطرق التواصل.',
      'edificio-canada': 'صفحة هبوط لمبنى سكني في بيلو هوريزونتي، البرازيل.',
      'pomodoro-claw': 'مؤقت بومودورو تمنحك فيه كل جلسة مكتملة قطعة قابلة للجمع.',
      'tree-ascension': 'لعبة دفاع عن الأبراج من نوع idle مرسومة على Canvas، تُلعب في المتصفح.',
      savana: 'مشروع دراسي لمتجر حيوانات أليفة بلغتين، مع سلة مشتريات وحالة عامة.',
      'breath-natural': 'مشروع دراسي لمتجر نباتات مع سلة مشتريات وترجمات وبيانات من API.',
      'food-hut': 'صفحة هبوط لتوصيل الطعام، مشروع دراسي مبني على تصميم Figma.',
      ambrosia: 'مقال تفاعلي عن أحد أصناف التفاح، مكتوب بـ Rust ومُترجم إلى WebAssembly.',
    },
  },
  career: {
    title: 'المسار',
    subtitle: 'المهني',
    present: 'حالياً',
    timeline: [
      {
        id: 1,
        period: 'يوليو 2025 — الحالي',
        company: 'Consir Informática',
        role: 'مهندس واجهة أمامية',
        desc: 'أنقل نظامًا قديمًا إلى Vue 3 وTypeScript، مع Pinia وPWA، وأتولّى الإصلاحات التي تمسّ الواجهة الأمامية والـ API معًا. أستخدم وكلاء الذكاء الاصطناعي يوميًا، مع اختبارات ومراجعة كود في كل تسليم.',
        tags: ['Vue 3', 'TypeScript', 'Pinia', 'PWA'],
      },
      {
        id: 3,
        period: 'يناير 2025 — يوليو 2025',
        company: 'Freelance',
        role: 'مستشار واجهة أمامية',
        desc: 'مواقع وأدوات لعملاء مثل Itu Pneus و RvOne، مع الاهتمام بالأداء و SEO.',
        tags: ['Next.js 15', 'SEO', 'Consultancy'],
      },
      {
        id: 4,
        period: 'أكتوبر 2021 — ديسمبر 2024',
        company: 'Labi9 Tecnologia',
        role: 'مطور واجهة أمامية',
        desc: 'أكثر من 3 سنوات في منظومة التكنولوجيا المالية. تطوير واجهات معقدة مع React و Qwik و Nuxt.',
        tags: ['React', 'Nuxt', 'Fintech'],
      },
      {
        id: 5,
        period: '2019',
        company: 'SIALOG Software',
        role: 'متدرب تقني',
        desc: 'أساسيات Ruby on Rails و JasperReports للخدمات اللوجستية.',
        tags: ['Ruby on Rails', 'Git'],
      },
    ],
  },
  certs: {
    title: 'التقدير',
    subtitle: 'والشهادات',
    proficiency: 'إتقان الإنجليزية',
    certificate: 'شهادة EF SET',
    level: 'C1 متقدم',
  },
  cta: {
    title: 'هل لديك مشروع',
    subtitle: 'في ذهنك؟',
    desc: 'أخبرني بما تحتاجه، وظيفة أو مشروع عمل حر، وسأرد عليك بكيف يمكنني المساعدة.',
    button: 'أرسل لي بريدًا إلكترونيًا',
    whatsapp: 'واتساب',
    whatsappMessage: 'مرحبًا Ricardo! اطلعت على ملف أعمالك وأود الحديث عن وظيفة أو مشروع.',
  },
  footer: {
    rights: 'جميع الحقوق محفوظة.',
    links: 'روابط التذييل',
    github: 'زيارة ملف GitHub',
    scrollTop: 'التمرير إلى أعلى الصفحة',
  },
}

export default translation
