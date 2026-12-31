import type { TranslationContent } from '../translation-types'

const translation: TranslationContent = {
  seo: {
    title: 'Ricardo Camilo | Frontend Mühendisi · Vue 3 & TypeScript',
    desc: 'Vue.js, React ve TypeScript ile 5+ yıl deneyimli frontend geliştirici. Eski sistemleri modernize ediyor, yapay zekâ, testler ve kod incelemesiyle hızlı teslim ediyorum. Uzaktan ve freelance işlere açığım.',
  },
  errorBoundary: { title: 'Bir şeyler ters gitti.', retry: 'Tekrar dene' },
  nav: {
    work: 'Portfolyo',
    about: 'Hakkımda',
    services: 'Hizmetler',
    career: 'Kariyer',
    contact: 'İletişim',
    menu: 'Menü',
  },
  a11y: {
    skipToContent: 'Ana içeriğe atla',
    selectLanguage: 'Dil seç',
    languageSelection: 'Dil seçimi',
  },
  hero: {
    title: 'Frontend Mühendisi',
    subtitle: 'Vue.js & TypeScript',
    desc: "5 yılı aşkın süredir Vue.js, React ve TypeScript ile arayüzler geliştiriyorum. İş dışında, veritabanından ekrana kadar kendi Ruby on Rails ürünüm DIA'yı geliştiriyorum.",
    cta: 'Konuşalım',
    badge: 'Uzaktan iş ve freelance için açık',
  },
  about: {
    quote: 'Çalışan ve başkasının da bakımını yapabileceği işler teslim etmeyi seviyorum.',
    bio: "Ben Ricardo Camilo, 5 yılı aşkın süredir Vue.js, React ve TypeScript ile çalışan bir frontend geliştiricisiyim. İşte eski bir sistemi Vue 3'e taşıyorum. İş dışında, Ruby on Rails ve PostgreSQL ile yaptığım kendi ürünüm DIA'yı ayakta tutuyorum.",
    details:
      'Zaman kazanmak için her gün yapay zekâ ajanları kullanıyorum ama canlıya giden her şey benden geçiyor: okuyorum, test ediyorum ve sonucun sorumluluğunu alıyorum.',
    stats: { exp: '5+ Yıl', projects: '20+', eng: 'İngilizce C1' },
    statsLabels: { exp: 'Deneyim', projects: 'Proje', eng: 'Yetkinlik' },
    portraitAlt: 'Ricardo Camilo portresi',
  },
  services: {
    s1: {
      title: "Vue 3 ve TypeScript'e Geçiş",
      desc: "Vue 2 veya jQuery ile yazılmış eski sistemleri, çalışan kısımları bozmadan adım adım Vue 3 ve TypeScript'e taşıyorum.",
    },
    s2: {
      title: 'İhtiyaca Özel İç Araçlar',
      desc: 'Ekibiniz tablolar ve elle yapılan işlerle uğraşıyorsa, bunu çözen basit bir sistem yaparım.',
    },
    s3: {
      title: 'SEO Uyumlu Hızlı Siteler',
      desc: "Next.js veya Nuxt ile hızlı açılan ve Google'da görünen açılış sayfaları ve siteler.",
    },
  },
  skills: { title: 'Teknolojiler', subtitle: '& Araçlar' },
  work: {
    title: 'Seçilmiş',
    subtitle: 'Çalışmalar',
    viewAll: "Tam GitHub'ı Görüntüle",
    viewProject: 'Projeyi Gör',
    viewFullSize: 'Tam boyutu görüntüle',
    projectCategory: 'Proje kategorisi',
    featured: 'Ana proje',
    studies: 'Çalışma projeleri',
    projects: {
      dia: 'Ana projem. Varsayılan olarak gizli, topluluğu olan bir rüya günlüğü; rüyalar arasındaki bağlantıları gösteriyor ve yapay zekâ ile yorumlar sunuyor. Ruby on Rails ve PostgreSQL ile, testler ve CI ile yaptım.',
      'itu-pneus': 'Hizmetler, teklifler ve iletişim bilgileri içeren bir lastikçi sitesi.',
      'edificio-canada': "Brezilya, Belo Horizonte'deki bir konut binası için açılış sayfası.",
      'pomodoro-claw':
        'Tamamlanan her oturumun bir koleksiyon parçası kazandırdığı Pomodoro sayacı.',
      'tree-ascension': 'Canvas ile çizilmiş, tarayıcıda oynanan idle kule savunma oyunu.',
      savana: "Sepeti ve global state'i olan, iki dilli evcil hayvan mağazası çalışması.",
      'breath-natural': 'Sepet, çeviriler ve API verisi içeren bitki mağazası çalışması.',
      'food-hut': 'Bir Figma tasarımından yapılan yemek teslimatı açılış sayfası çalışması.',
      ambrosia:
        "Bir elma çeşidi hakkında, Rust ile yazılıp WebAssembly'ye derlenen etkileşimli makale.",
    },
  },
  career: {
    title: 'Profesyonel',
    subtitle: 'Geçmiş',
    present: 'Şu Anda',
    timeline: [
      {
        id: 1,
        period: 'Tem 2025 — Günümüz',
        company: 'Consir Informática',
        role: 'Frontend Mühendisi',
        desc: "Eski bir sistemi Pinia ve PWA ile Vue 3 ve TypeScript'e taşıyorum, frontend ve API'yi birlikte etkileyen düzeltmelerle ilgileniyorum. Her gün yapay zekâ ajanları kullanıyorum, her teslimde test ve code review ile.",
        tags: ['Vue 3', 'TypeScript', 'Pinia', 'PWA'],
      },
      {
        id: 3,
        period: 'Oca 2025 — Tem 2025',
        company: 'Freelance',
        role: 'Frontend Danışmanı',
        desc: "Itu Pneus ve RvOne gibi müşteriler için performansa ve SEO'ya özen gösterilen siteler ve araçlar.",
        tags: ['Next.js 15', 'SEO', 'Danışmanlık'],
      },
      {
        id: 4,
        period: 'Eki 2021 — Ara 2024',
        company: 'Labi9 Tecnologia',
        role: 'Frontend Geliştirici',
        desc: 'Fintech ekosisteminde 3+ yıl. React, Qwik ve Nuxt ile karmaşık arayüz geliştirme.',
        tags: ['React', 'Nuxt', 'Fintech'],
      },
      {
        id: 5,
        period: '2019',
        company: 'SIALOG Software',
        role: 'Teknik Stajyer',
        desc: 'Lojistik için Ruby on Rails ve JasperReports temelleri.',
        tags: ['Ruby on Rails', 'Git'],
      },
    ],
  },
  certs: {
    title: 'Tanınma',
    subtitle: 've Sertifikalar',
    proficiency: 'İngilizce Yeterlilik',
    certificate: 'EF SET Sertifikası',
    level: 'C1 İleri',
  },
  cta: {
    title: 'Aklınızda bir',
    subtitle: 'proje mi var?',
    desc: 'Neye ihtiyacınız olduğunu anlatın, iş ilanı ya da freelance proje, size nasıl yardımcı olabileceğimi yazayım.',
    button: 'Bana E-posta Gönder',
    whatsapp: 'WhatsApp',
    whatsappMessage:
      'Merhaba Ricardo! Portfolyonu gördüm, bir pozisyon ya da proje hakkında konuşmak isterim.',
  },
  footer: {
    rights: 'Tüm hakları saklıdır.',
    links: 'Alt bilgi bağlantıları',
    github: 'GitHub profilini ziyaret et',
    scrollTop: 'Sayfanın başına dön',
  },
}

export default translation
