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
    desc: 'Saya membuat antarmuka dengan Vue.js, React, dan TypeScript selama lebih dari 5 tahun. Di luar pekerjaan, saya membangun DIA, produk saya sendiri dengan Ruby on Rails, dari database sampai layar.',
    cta: 'Mari Bicara',
    badge: 'Terbuka untuk kerja remote & freelance',
  },
  about: {
    quote: 'Saya suka menyerahkan hasil yang berjalan dan bisa dirawat orang lain.',
    bio: 'Saya Ricardo Camilo, developer frontend lebih dari 5 tahun dengan Vue.js, React, dan TypeScript. Di kantor, saya sedang memindahkan sistem lama ke Vue 3. Di luar itu, saya menjaga DIA tetap berjalan, produk saya sendiri dengan Ruby on Rails dan PostgreSQL.',
    details:
      'Saya memakai agen AI setiap hari untuk menghemat waktu, tapi semua yang masuk produksi lewat saya dulu: saya baca, saya uji, dan saya bertanggung jawab atas hasilnya.',
    stats: { exp: '5+ Tahun', projects: '20+', eng: 'Bahasa Inggris C1' },
    statsLabels: { exp: 'Pengalaman', projects: 'Proyek', eng: 'Kemahiran' },
    portraitAlt: 'Potret Ricardo Camilo',
  },
  services: {
    s1: {
      title: 'Migrasi ke Vue 3 & TypeScript',
      desc: 'Saya mengambil sistem lama di Vue 2 atau jQuery dan memindahkannya ke Vue 3 dan TypeScript sedikit demi sedikit, tanpa merusak yang sudah berjalan.',
    },
    s2: {
      title: 'Alat Internal Sesuai Kebutuhan',
      desc: 'Kalau tim Anda masih hidup di spreadsheet dan kerja manual, saya buatkan sistem sederhana yang menyelesaikannya.',
    },
    s3: {
      title: 'Situs Cepat dengan SEO',
      desc: 'Landing page dan situs dengan Next.js atau Nuxt yang cepat dibuka dan muncul di Google.',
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
    studies: 'Proyek belajar',
    projects: {
      dia: 'Proyek utama saya. Jurnal mimpi dengan komunitas, privat secara default, yang menunjukkan hubungan antarmimpi dan memberi refleksi dengan AI. Saya buat dengan Ruby on Rails dan PostgreSQL, dengan tes dan CI.',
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
        period: 'Jul 2025 — Sekarang',
        company: 'Consir Informática',
        role: 'Frontend Engineer',
        desc: 'Saya memigrasikan sistem lama ke Vue 3 dan TypeScript, dengan Pinia dan PWA, dan menangani perbaikan yang menyentuh frontend dan API. Saya memakai agen AI setiap hari, dengan tes dan code review di setiap rilis.',
        tags: ['Vue 3', 'TypeScript', 'Pinia', 'PWA'],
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
    title: 'Punya proyek',
    subtitle: 'di kepala?',
    desc: 'Ceritakan apa yang Anda butuhkan, lowongan atau proyek freelance, dan saya balas bagaimana saya bisa membantu.',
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
