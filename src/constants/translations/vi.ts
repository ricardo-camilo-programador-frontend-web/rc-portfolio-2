import type { TranslationContent } from '../translation-types'

const translation: TranslationContent = {
  seo: {
    title: 'Ricardo Camilo | Kỹ sư Frontend · Vue 3 & TypeScript',
    desc: 'Lập trình viên frontend với hơn 5 năm làm việc cùng Vue.js, React và TypeScript. Hiện đại hóa hệ thống cũ và giao nhanh với AI, kiểm thử và code review. Sẵn sàng làm việc từ xa và freelance.',
  },
  errorBoundary: { title: 'Đã xảy ra lỗi.', retry: 'Thử lại' },
  nav: {
    work: 'Portfolio',
    about: 'Giới thiệu',
    services: 'Dịch vụ',
    career: 'Sự nghiệp',
    contact: 'Liên hệ',
    menu: 'Menu',
  },
  a11y: {
    skipToContent: 'Chuyển đến nội dung chính',
    selectLanguage: 'Chọn ngôn ngữ',
    languageSelection: 'Chọn ngôn ngữ',
  },
  hero: {
    title: 'Kỹ sư Frontend',
    subtitle: 'Vue.js & TypeScript',
    desc: 'Hơn 5 năm xây dựng giao diện với Vue.js, React và TypeScript. Hiện tôi đang tiến tới full stack qua DIA, sản phẩm của riêng mình.',
    cta: 'Nói chuyện',
    badge: 'Sẵn sàng làm việc từ xa & freelance',
  },
  about: {
    quote: 'Công việc tốt là được kiểm thử, rà soát và bàn giao.',
    bio: 'Tôi là Ricardo Camilo, lập trình viên frontend với hơn 5 năm kinh nghiệm về Vue.js, React và TypeScript. Tôi hiện đại hóa các hệ thống cũ và đang mở rộng sang full stack với DIA, sản phẩm Ruby on Rails và PostgreSQL do tôi xây dựng và vận hành trên production.',
    details:
      'Tôi dùng tác nhân AI để giao nhanh hơn, đồng thời tự review, kiểm thử và chịu trách nhiệm cho từng dòng code lên production.',
    stats: { exp: '5+ năm', projects: '20+', eng: 'Tiếng Anh C1' },
    statsLabels: { exp: 'Kinh nghiệm', projects: 'Dự án', eng: 'Thành thạo' },
    portraitAlt: 'Chân dung Ricardo Camilo',
  },
  services: {
    s1: {
      title: 'Phát triển Vue.js & React',
      desc: 'Ứng dụng mạnh mẽ với Vue 3, Next.js và Nuxt. Mã sạch, đã kiểm tra và sẵn sàng mở rộng.',
    },
    s2: {
      title: 'Hiện đại hóa hệ thống legacy',
      desc: 'Chuyên môn di chuyển hệ thống legacy sang các stack hiện đại như Vue 3 và TypeScript.',
    },
    s3: {
      title: 'Hiệu suất & SEO',
      desc: 'Trang nhanh, dễ tiếp cận và dễ tìm trên công cụ tìm kiếm.',
    },
  },
  skills: { title: 'Công nghệ', subtitle: '& Công cụ' },
  work: {
    title: 'Công trình',
    subtitle: 'Chọn lọc',
    viewAll: 'Xem GitHub đầy đủ',
    viewProject: 'Xem Dự án',
    viewFullSize: 'Xem kích thước đầy đủ',
    projectCategory: 'Danh mục dự án',
    featured: 'Dự án chính',
    projects: {
      dia: 'Dự án chính của tôi: nhật ký và cộng đồng về giấc mơ, mặc định riêng tư. Ứng dụng cho thấy mối liên hệ giữa các giấc mơ và đưa ra suy ngẫm bằng AI. Làm bằng Ruby on Rails và PostgreSQL, có kiểm thử tự động và CI.',
      'itu-pneus': 'Trang web cửa hàng lốp xe, có dịch vụ, ưu đãi và liên hệ.',
      'edificio-canada': 'Landing page cho một tòa nhà dân cư ở Belo Horizonte, Brazil.',
      'pomodoro-claw': 'Đồng hồ Pomodoro, mỗi phiên hoàn thành nhận một món sưu tầm.',
      'tree-ascension': 'Trò chơi idle thủ thành vẽ bằng Canvas, chơi ngay trên trình duyệt.',
      savana:
        'Dự án học tập về cửa hàng thú cưng, hai ngôn ngữ, có giỏ hàng và trạng thái toàn cục.',
      'breath-natural':
        'Dự án học tập về cửa hàng cây cảnh, có giỏ hàng, bản dịch và dữ liệu từ API.',
      'food-hut': 'Landing page giao đồ ăn, dự án học tập dựa trên thiết kế Figma.',
      ambrosia:
        'Bài viết tương tác về một giống táo, viết bằng Rust và biên dịch sang WebAssembly.',
    },
  },
  career: {
    title: 'Lịch sử',
    subtitle: 'Nghề nghiệp',
    present: 'Hiện tại',
    timeline: [
      {
        id: 1,
        period: 'Tháng 11/2025 — Hiện tại',
        company: 'Consir Informática',
        role: 'Kỹ sư Frontend',
        desc: 'Chuyển một hệ thống nội bộ cũ sang Vue 3 và TypeScript, với Pinia và PWA. Tôi dùng tác nhân AI hằng ngày, có kiểm thử và CI hỗ trợ.',
        tags: ['Vue 3', 'TypeScript', 'Pinia', 'PWA'],
      },
      {
        id: 2,
        period: 'Tháng 7/2025 — Tháng 11/2025',
        company: 'Consir Informática',
        role: 'Kỹ sư Frontend Mid',
        desc: 'Phát triển và bảo trì hệ thống doanh nghiệp với Vue.js và TypeScript.',
        tags: ['Vue.js', 'TypeScript', 'Enterprise'],
      },
      {
        id: 3,
        period: 'Tháng 1/2025 — Tháng 7/2025',
        company: 'Freelance',
        role: 'Tư vấn Frontend',
        desc: 'Trang web và công cụ cho khách hàng như Itu Pneus và RvOne, chú trọng hiệu năng và SEO.',
        tags: ['Next.js 15', 'SEO', 'Tư vấn'],
      },
      {
        id: 4,
        period: 'Tháng 10/2021 — Tháng 12/2024',
        company: 'Labi9 Tecnologia',
        role: 'Lập trình viên Frontend',
        desc: '3+ năm trong hệ sinh thái fintech. Phát triển giao diện phức tạp với React, Qwik và Nuxt.',
        tags: ['React', 'Nuxt', 'Fintech'],
      },
      {
        id: 5,
        period: '2019',
        company: 'SIALOG Software',
        role: 'Thực tập viên Kỹ thuật',
        desc: 'Nền tảng về Ruby on Rails và JasperReports cho logistics.',
        tags: ['Ruby on Rails', 'Git'],
      },
    ],
  },
  certs: {
    title: 'Công nhận',
    subtitle: 'và Chứng chỉ',
    proficiency: 'Trình độ tiếng Anh',
    certificate: 'Chứng chỉ EF SET',
    level: 'C1 Nâng cao',
  },
  cta: {
    title: 'Nâng cấp',
    subtitle: 'Sản phẩm số của bạn',
    desc: 'Bạn có vị trí tuyển dụng hoặc dự án? Hãy cho tôi biết bạn cần gì, tôi sẽ trả lời mình có thể giúp thế nào.',
    button: 'Gửi email cho tôi',
    whatsapp: 'WhatsApp',
    whatsappMessage:
      'Chào Ricardo! Tôi đã xem portfolio của bạn và muốn trao đổi về một vị trí hoặc dự án.',
  },
  footer: {
    rights: 'Đã đăng ký bản quyền.',
    links: 'Liên kết chân trang',
    github: 'Truy cập hồ sơ GitHub',
    scrollTop: 'Cuộn lên đầu trang',
  },
}

export default translation
