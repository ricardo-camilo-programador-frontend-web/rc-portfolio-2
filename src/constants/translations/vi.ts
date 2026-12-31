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
    desc: 'Tôi làm giao diện với Vue.js, React và TypeScript hơn 5 năm. Ngoài giờ làm, tôi xây dựng DIA, sản phẩm Ruby on Rails của riêng tôi, từ cơ sở dữ liệu đến màn hình.',
    cta: 'Nói chuyện',
    badge: 'Sẵn sàng làm việc từ xa & freelance',
  },
  about: {
    quote: 'Tôi thích bàn giao những thứ chạy được và người khác có thể bảo trì.',
    bio: 'Tôi là Ricardo Camilo, lập trình viên frontend hơn 5 năm với Vue.js, React và TypeScript. Ở công ty, tôi đang chuyển một hệ thống cũ sang Vue 3. Ngoài giờ, tôi duy trì DIA, sản phẩm riêng làm bằng Ruby on Rails và PostgreSQL.',
    details:
      'Tôi dùng các agent AI mỗi ngày để tiết kiệm thời gian, nhưng mọi thứ lên production đều qua tay tôi: tôi đọc, kiểm thử và chịu trách nhiệm về kết quả.',
    stats: { exp: '5+ năm', projects: '20+', eng: 'Tiếng Anh C1' },
    statsLabels: { exp: 'Kinh nghiệm', projects: 'Dự án', eng: 'Thành thạo' },
    portraitAlt: 'Chân dung Ricardo Camilo',
  },
  services: {
    s1: {
      title: 'Chuyển đổi sang Vue 3 & TypeScript',
      desc: 'Tôi nhận các hệ thống cũ viết bằng Vue 2 hoặc jQuery và chuyển dần sang Vue 3 và TypeScript, không làm hỏng những gì đang chạy.',
    },
    s2: {
      title: 'Công cụ nội bộ theo yêu cầu',
      desc: 'Nếu đội của bạn đang sống với bảng tính và việc thủ công, tôi làm một hệ thống đơn giản để giải quyết chuyện đó.',
    },
    s3: {
      title: 'Website nhanh, chuẩn SEO',
      desc: 'Landing page và website bằng Next.js hoặc Nuxt, tải nhanh và xuất hiện trên Google.',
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
    studies: 'Dự án học tập',
    projects: {
      dia: 'Dự án chính của tôi. Một nhật ký giấc mơ có cộng đồng, riêng tư theo mặc định, cho thấy các giấc mơ liên kết với nhau và đưa ra suy ngẫm bằng AI. Tôi làm bằng Ruby on Rails và PostgreSQL, có kiểm thử và CI.',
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
        period: 'Tháng 7/2025 — Hiện tại',
        company: 'Consir Informática',
        role: 'Kỹ sư Frontend',
        desc: 'Tôi đang chuyển một hệ thống cũ sang Vue 3 và TypeScript, với Pinia và PWA, và lo các bản sửa liên quan đến cả frontend lẫn API. Tôi dùng agent AI hằng ngày, với kiểm thử và code review ở mỗi lần bàn giao.',
        tags: ['Vue 3', 'TypeScript', 'Pinia', 'PWA'],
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
    title: 'Bạn có dự án',
    subtitle: 'trong đầu?',
    desc: 'Hãy cho tôi biết bạn cần gì, một vị trí tuyển dụng hay dự án freelance, tôi sẽ trả lời xem mình giúp được gì.',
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
