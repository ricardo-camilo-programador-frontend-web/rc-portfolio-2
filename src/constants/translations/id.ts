import type { TranslationContent } from '../translation-types'

const translation: TranslationContent = {
  seo: {
    title: 'Ricardo Camilo | Insinyur Frontend · Vue 3 & TypeScript',
    desc: 'Developer frontend dengan pengalaman 5+ tahun di Vue.js, React, dan TypeScript. Memodernisasi sistem lama dan mengirim cepat dengan AI, pengujian, dan code review. Terbuka untuk kerja jarak jauh dan freelance.',
  },
  errorBoundary: { title: 'Terjadi kesalahan.', retry: 'Coba lagi' },
  nav: {
    work: 'Portofolio',
    about: 'Tentang',
    services: 'Layanan',
    career: 'Karier',
    contact: 'Kontak',
    menu: 'Menu',
  },
  a11y: {
    skipToContent: 'Lewati ke konten utama',
    selectLanguage: 'Pilih bahasa',
    languageSelection: 'Pemilihan bahasa',
  },
  hero: {
    title: 'Insinyur Frontend',
    subtitle: 'Vue.js & TypeScript',
    desc: '5+ tahun membuat antarmuka dengan Vue.js, React, dan TypeScript. Kini berkembang ke full stack dengan membangun DIA, produk saya sendiri.',
    cta: 'Mari Bicara',
    badge: 'Terbuka untuk kerja remote & freelance',
  },
  about: {
    quote: 'Pekerjaan yang baik itu diuji, ditinjau, dan diselesaikan.',
    bio: 'Saya Ricardo Camilo, developer frontend dengan pengalaman 5+ tahun di Vue.js, React, dan TypeScript. Saya memodernisasi sistem lama dan kini berkembang ke full stack lewat DIA, produk Ruby on Rails dan PostgreSQL yang saya bangun dan jalankan di produksi.',
    details:
      'Saya memakai agen AI untuk mengirim lebih cepat, lalu meninjau, menguji, dan bertanggung jawab atas setiap baris yang masuk produksi.',
    stats: { exp: '5+ Tahun', projects: '20+', eng: 'Bahasa Inggris C1' },
    statsLabels: { exp: 'Pengalaman', projects: 'Proyek', eng: 'Kemahiran' },
    portraitAlt: 'Potret Ricardo Camilo',
  },
  services: {
    s1: {
      title: 'Pengembangan Vue.js & React',
      desc: 'Aplikasi yang kuat dengan Vue 3, Next.js, dan Nuxt. Kode bersih, teruji, dan siap untuk skala.',
    },
    s2: {
      title: 'Modernisasi Sistem Legacy',
      desc: 'Keahlian dalam memigrasikan sistem legacy ke stack modern seperti Vue 3 dan TypeScript.',
    },
    s3: {
      title: 'Performa & SEO',
      desc: 'Halaman yang cepat, mudah diakses, dan mudah ditemukan di mesin pencari.',
    },
  },
  skills: { title: 'Teknologi', subtitle: '& Alat' },
  work: {
    title: 'Karya',
    subtitle: 'Pilihan',
    viewAll: 'Lihat GitHub Lengkap',
    viewProject: 'Lihat Proyek',
    viewFullSize: 'Lihat ukuran penuh',
    projectCategory: 'Kategori proyek',
    featured: 'Proyek utama',
    projects: {
      dia: 'Proyek utama saya: jurnal dan komunitas mimpi yang privat secara bawaan. Menampilkan hubungan antar mimpi dan menawarkan refleksi dengan AI. Dibuat dengan Ruby on Rails dan PostgreSQL, dengan pengujian otomatis dan CI.',
      'itu-pneus': 'Situs toko ban, berisi layanan, penawaran, dan kontak.',
      'edificio-canada': 'Landing page gedung hunian di Belo Horizonte, Brasil.',
      'pomodoro-claw': 'Timer Pomodoro yang memberi satu koleksi untuk setiap sesi selesai.',
      'tree-ascension': 'Game idle tower defense berbasis Canvas, dimainkan di browser.',
      savana: 'Studi toko hewan dalam dua bahasa, dengan keranjang dan state global.',
      'breath-natural': 'Studi toko tanaman dengan keranjang, terjemahan, dan data dari API.',
      'food-hut': 'Landing page pesan antar makanan, studi dari desain Figma.',
      ambrosia:
        'Artikel interaktif tentang satu varietas apel, ditulis dalam Rust dan dikompilasi ke WebAssembly.',
    },
  },
  career: {
    title: 'Riwayat',
    subtitle: 'Profesional',
    present: 'Saat Ini',
    timeline: [
      {
        id: 1,
        period: 'Nov 2025 — Sekarang',
        company: 'Consir Informática',
        role: 'Frontend Engineer',
        desc: 'Migrasi sistem internal lama ke Vue 3 dan TypeScript, dengan Pinia dan PWA. Saya memakai agen AI setiap hari, didukung pengujian dan CI.',
        tags: ['Vue 3', 'TypeScript', 'Pinia', 'PWA'],
      },
      {
        id: 2,
        period: 'Jul 2025 — Nov 2025',
        company: 'Consir Informática',
        role: 'Frontend Engineer Mid',
        desc: 'Pengembangan dan pemeliharaan sistem perusahaan dengan Vue.js dan TypeScript.',
        tags: ['Vue.js', 'TypeScript', 'Enterprise'],
      },
      {
        id: 3,
        period: 'Jan 2025 — Jul 2025',
        company: 'Freelance',
        role: 'Konsultan Frontend',
        desc: 'Situs dan alat untuk klien seperti Itu Pneus dan RvOne, dengan perhatian pada performa dan SEO.',
        tags: ['Next.js 15', 'SEO', 'Konsultansi'],
      },
      {
        id: 4,
        period: 'Okt 2021 — Des 2024',
        company: 'Labi9 Tecnologia',
        role: 'Frontend Developer',
        desc: '3+ tahun di ekosistem fintech. Pengembangan antarmuka kompleks dengan React, Qwik, dan Nuxt.',
        tags: ['React', 'Nuxt', 'Fintech'],
      },
      {
        id: 5,
        period: '2019',
        company: 'SIALOG Software',
        role: 'Magang Teknis',
        desc: 'Dasar-dasar Ruby on Rails dan JasperReports untuk logistik.',
        tags: ['Ruby on Rails', 'Git'],
      },
    ],
  },
  certs: {
    title: 'Pengakuan',
    subtitle: '& Sertifikasi',
    proficiency: 'Kemahiran Bahasa Inggris',
    certificate: 'Sertifikat EF SET',
    level: 'C1 Mahir',
  },
  cta: {
    title: 'Tingkatkan',
    subtitle: 'Produk Digital Anda',
    desc: 'Punya lowongan atau proyek? Ceritakan kebutuhan Anda dan saya akan menjawab bagaimana saya bisa membantu.',
    button: 'Email Saya',
    whatsapp: 'WhatsApp',
    whatsappMessage:
      'Halo Ricardo! Saya melihat portofolio Anda dan ingin membahas lowongan atau proyek.',
  },
  footer: {
    rights: 'Hak cipta dilindungi.',
    links: 'Tautan footer',
    github: 'Kunjungi profil GitHub',
    scrollTop: 'Gulir ke atas halaman',
  },
}

export default translation
