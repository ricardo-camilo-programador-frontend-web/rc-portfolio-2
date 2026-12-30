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
    desc: '5+ yıldır Vue.js, React ve TypeScript ile arayüzler geliştiriyorum. Şimdi kendi ürünüm DIA ile full stack yönünde ilerliyorum.',
    cta: 'Konuşalım',
    badge: 'Uzaktan iş ve freelance için açık',
  },
  about: {
    quote: 'İyi iş test edilir, gözden geçirilir ve teslim edilir.',
    bio: 'Ben Ricardo Camilo, Vue.js, React ve TypeScript ile 5+ yıl deneyimli bir frontend geliştiriciyim. Eski sistemleri modernize ediyorum ve kendi geliştirip üretimde çalıştırdığım Ruby on Rails ve PostgreSQL ürünü DIA ile full stack tarafına genişliyorum.',
    details:
      'Daha hızlı teslim etmek için yapay zekâ ajanları kullanıyor, üretime giden her satırı inceliyor, test ediyor ve sorumluluğunu alıyorum.',
    stats: { exp: '5+ Yıl', projects: '20+', eng: 'İngilizce C1' },
    statsLabels: { exp: 'Deneyim', projects: 'Proje', eng: 'Yetkinlik' },
    portraitAlt: 'Ricardo Camilo portresi',
  },
  services: {
    s1: {
      title: 'Vue.js ve React Geliştirme',
      desc: 'Vue 3, Next.js ve Nuxt ile sağlam uygulamalar. Temiz kod, test edilmiş ve ölçeğe hazır.',
    },
    s2: {
      title: 'Eski Sistem Modernizasyonu',
      desc: 'Eski sistemleri Vue 3 ve TypeScript gibi modern yığınlarla geçiş konusunda uzmanlık.',
    },
    s3: {
      title: 'Performans ve SEO',
      desc: 'Hızlı, erişilebilir ve arama motorlarında kolay bulunan sayfalar.',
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
    projects: {
      dia: 'Ana projem: varsayılan olarak gizli bir rüya günlüğü ve topluluğu. Rüyalar arasındaki bağlantıları gösterir ve yapay zekâ ile yorumlar sunar. Ruby on Rails ve PostgreSQL ile, otomatik testler ve CI kullanılarak yapıldı.',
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
        period: 'Kas 2025 — Günümüz',
        company: 'Consir Informática',
        role: 'Frontend Mühendisi',
        desc: "Eski bir iç sistemin Pinia ve PWA ile Vue 3 ve TypeScript'e taşınması. Her gün testler ve CI desteğiyle yapay zekâ ajanları kullanıyorum.",
        tags: ['Vue 3', 'TypeScript', 'Pinia', 'PWA'],
      },
      {
        id: 2,
        period: 'Tem 2025 — Kas 2025',
        company: 'Consir Informática',
        role: 'Orta Seviye Frontend Mühendisi',
        desc: 'Vue.js ve TypeScript ile kurumsal sistemlerin geliştirilmesi ve bakımı.',
        tags: ['Vue.js', 'TypeScript', 'Enterprise'],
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
    title: 'Dijital',
    subtitle: 'Ürününüzü Yükseltin',
    desc: 'Açık bir pozisyonunuz veya projeniz mi var? İhtiyacınızı anlatın, nasıl yardımcı olabileceğimi yazayım.',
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
