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
    desc: 'Vue.js, React, TypeScript로 5년 넘게 인터페이스를 만들고 있습니다. 일 밖에서는 제 Ruby on Rails 제품 DIA를 데이터베이스부터 화면까지 만들고 있습니다.',
    cta: '대화하기',
    badge: '원격 근무 및 프리랜스 가능',
  },
  about: {
    quote: '잘 돌아가고 다른 사람도 유지보수할 수 있는 결과물을 좋아합니다.',
    bio: 'Ricardo Camilo입니다. Vue.js, React, TypeScript로 5년 넘게 프론트엔드 개발을 하고 있습니다. 회사에서는 레거시 시스템을 Vue 3로 옮기고 있고, 일 밖에서는 Ruby on Rails와 PostgreSQL로 만든 제 제품 DIA를 운영합니다.',
    details: '시간을 아끼려고 매일 AI 에이전트를 쓰지만, 프로덕션에 나가는 모든 것은 제가 직접 읽고 테스트하고 결과를 책임집니다.',
    stats: { exp: '5년 이상', projects: '20+', eng: '영어 C1' },
    statsLabels: { exp: '경험', projects: '프로젝트', eng: '숙련도' },
    portraitAlt: '리카르도 카밀로 초상',
  },
  services: {
    s1: {
      title: 'Vue 3 & TypeScript 마이그레이션',
      desc: 'Vue 2나 jQuery로 된 오래된 시스템을 지금 돌아가는 부분을 깨지 않고 조금씩 Vue 3와 TypeScript로 옮깁니다.',
    },
    s2: {
      title: '맞춤형 사내 도구',
      desc: '팀이 스프레드시트와 수작업에 묶여 있다면, 그걸 해결하는 간단한 시스템을 만듭니다.',
    },
    s3: {
      title: '빠르고 SEO에 강한 웹사이트',
      desc: 'Next.js나 Nuxt로 만든, 빨리 열리고 구글에 잘 나오는 랜딩 페이지와 웹사이트.',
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
    studies: '학습 프로젝트',
    projects: {
      dia: '제 메인 프로젝트입니다. 기본은 비공개인 커뮤니티형 꿈 일기로, 꿈 사이의 연결을 보여 주고 AI 회고를 제공합니다. Ruby on Rails와 PostgreSQL로, 테스트와 CI를 갖춰 만들었습니다.',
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
        period: '2025년 7월 — 현재',
        company: 'Consir Informática',
        role: '프론트엔드 엔지니어',
        desc: '레거시 시스템을 Pinia와 PWA를 포함해 Vue 3와 TypeScript로 마이그레이션하고, 프론트엔드와 API에 걸친 수정을 맡고 있습니다. 매일 AI 에이전트를 쓰며, 모든 배포에 테스트와 코드 리뷰를 거칩니다.',
        tags: ['Vue 3', 'TypeScript', 'Pinia', 'PWA'],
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
    title: '생각 중인',
    subtitle: '프로젝트가 있나요?',
    desc: '채용이든 프리랜스 프로젝트든 필요한 것을 알려 주세요. 어떻게 도울 수 있는지 답장드릴게요.',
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
