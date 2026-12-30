import type { TranslationContent } from '../translation-types'

const translation: TranslationContent = {
  seo: {
    title: 'Ricardo Camilo | 프론트엔드 엔지니어 · Vue 3 & TypeScript',
    desc: 'Vue.js, React, TypeScript 경력 5년 이상의 프론트엔드 개발자. 레거시 시스템을 현대화하고 AI, 테스트, 코드 리뷰로 빠르게 제공합니다. 원격 근무와 프리랜스를 환영합니다.',
  },
  errorBoundary: { title: '문제가 발생했습니다.', retry: '다시 시도' },
  nav: {
    work: '포트폴리오',
    about: '소개',
    services: '서비스',
    career: '경력',
    contact: '연락처',
    menu: '메뉴',
  },
  a11y: {
    skipToContent: '주요 콘텐츠로 건너뛰기',
    selectLanguage: '언어 선택',
    languageSelection: '언어 선택',
  },
  hero: {
    title: '프론트엔드 엔지니어',
    subtitle: 'Vue.js & TypeScript',
    desc: '5년 이상 Vue.js, React, TypeScript로 인터페이스를 만들어 왔습니다. 지금은 제 제품 DIA를 만들며 풀스택으로 성장하고 있습니다.',
    cta: '대화하기',
    badge: '원격 근무 및 프리랜스 가능',
  },
  about: {
    quote: '좋은 작업은 테스트하고, 검토하고, 전달하는 것입니다.',
    bio: '저는 Vue.js, React, TypeScript 경력 5년 이상의 프론트엔드 개발자 Ricardo Camilo입니다. 레거시 시스템을 현대화하고 있으며, 직접 만들어 프로덕션에서 운영 중인 Ruby on Rails·PostgreSQL 제품 DIA로 풀스택까지 영역을 넓히고 있습니다.',
    details:
      'AI 에이전트로 더 빠르게 개발하고, 프로덕션에 나가는 모든 코드를 직접 리뷰하고 테스트하며 책임집니다.',
    stats: { exp: '5년 이상', projects: '20+', eng: '영어 C1' },
    statsLabels: { exp: '경험', projects: '프로젝트', eng: '숙련도' },
    portraitAlt: '리카르도 카밀로 초상',
  },
  services: {
    s1: {
      title: 'Vue.js 및 React 개발',
      desc: 'Vue 3, Next.js 및 Nuxt 를 사용한 강력한 애플리케이션. 깔끔한 코드, 테스트 완료 및 확장 준비됨.',
    },
    s2: {
      title: '레거시 시스템 현대화',
      desc: 'Vue 3 및 TypeScript 와 같은 최신 스택으로 레거시 시스템 마이그레이션 전문.',
    },
    s3: {
      title: '성능 및 SEO',
      desc: '빠르고 접근성이 좋으며 검색 엔진에서 찾기 쉬운 페이지.',
    },
  },
  skills: { title: '기술', subtitle: '스택' },
  work: {
    title: '선택된',
    subtitle: '작업',
    viewAll: '전체 GitHub 보기',
    viewProject: '프로젝트 보기',
    viewFullSize: '전체 크기 보기',
    projectCategory: '프로젝트 카테고리',
    featured: '주요 프로젝트',
    projects: {
      dia: '저의 주요 프로젝트로, 기본적으로 비공개인 꿈 일기이자 커뮤니티입니다. 꿈 사이의 연결을 보여 주고 AI 성찰을 제공합니다. Ruby on Rails와 PostgreSQL로 만들었고 자동화 테스트와 CI를 갖추었습니다.',
      'itu-pneus': '서비스, 할인, 연락처를 담은 타이어 매장 사이트.',
      'edificio-canada': '브라질 벨루오리존치의 주거용 건물 랜딩 페이지.',
      'pomodoro-claw': '세션을 마칠 때마다 수집품을 얻는 포모도로 타이머.',
      'tree-ascension': 'Canvas로 그린, 브라우저에서 즐기는 방치형 타워 디펜스 게임.',
      savana: '장바구니와 전역 상태를 갖춘 2개 언어 반려동물 상점 학습 프로젝트.',
      'breath-natural': '장바구니, 번역, API 데이터를 갖춘 식물 상점 학습 프로젝트.',
      'food-hut': 'Figma 디자인을 바탕으로 만든 음식 배달 랜딩 페이지 학습 프로젝트.',
      ambrosia: '사과 품종을 다룬 인터랙티브 글. Rust로 작성해 WebAssembly로 컴파일했습니다.',
    },
  },
  career: {
    title: '전문',
    subtitle: '이력',
    present: '현재',
    timeline: [
      {
        id: 1,
        period: '2025년 11월 — 현재',
        company: 'Consir Informática',
        role: '프론트엔드 엔지니어',
        desc: '사내 레거시 시스템을 Pinia와 PWA를 사용해 Vue 3와 TypeScript로 이전하고 있습니다. 테스트와 CI를 바탕으로 매일 AI 에이전트를 사용합니다.',
        tags: ['Vue 3', 'TypeScript', 'Pinia', 'PWA'],
      },
      {
        id: 2,
        period: '2025년 7월 — 2025년 11월',
        company: 'Consir Informática',
        role: '미드 프론트엔드 엔지니어',
        desc: 'Vue.js와 TypeScript로 기업용 시스템을 개발하고 유지보수했습니다.',
        tags: ['Vue.js', 'TypeScript', 'Enterprise'],
      },
      {
        id: 3,
        period: '2025년 1월 — 2025년 7월',
        company: 'Freelance',
        role: '프론트엔드 컨설턴트',
        desc: 'Itu Pneus, RvOne 같은 고객을 위해 성능과 SEO에 신경 쓴 사이트와 도구를 제작했습니다.',
        tags: ['Next.js 15', 'SEO', '컨설팅'],
      },
      {
        id: 4,
        period: '2021년 10월 — 2024년 12월',
        company: 'Labi9 Tecnologia',
        role: '프론트엔드 개발자',
        desc: '핀테크 생태계에서 3년 이상. React, Qwik, Nuxt로 복잡한 인터페이스 개발.',
        tags: ['React', 'Nuxt', 'Fintech'],
      },
      {
        id: 5,
        period: '2019',
        company: 'SIALOG Software',
        role: '기술 인턴',
        desc: '물류를 위한 Ruby on Rails 및 JasperReports 기초.',
        tags: ['Ruby on Rails', 'Git'],
      },
    ],
  },
  certs: {
    title: '인정',
    subtitle: '및 자격증',
    proficiency: '영어 능력',
    certificate: 'EF SET 인증서',
    level: 'C1 고급',
  },
  cta: {
    title: '디지털 제품을',
    subtitle: '업그레이드',
    desc: '채용 중이거나 프로젝트가 있으신가요? 필요한 것을 알려 주시면 어떻게 도울 수 있을지 답변드리겠습니다.',
    button: '이메일 보내기',
    whatsapp: 'WhatsApp',
    whatsappMessage:
      '안녕하세요, Ricardo님! 포트폴리오를 보고 채용 또는 프로젝트에 대해 이야기하고 싶습니다.',
  },
  footer: {
    rights: '모든 권리 보유.',
    links: '푸터 링크',
    github: 'GitHub 프로필 방문',
    scrollTop: '페이지 맨 위로 이동',
  },
}

export default translation
