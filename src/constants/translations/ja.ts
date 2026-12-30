import type { TranslationContent } from '../translation-types'

const translation: TranslationContent = {
  seo: {
    title: 'Ricardo Camilo | フロントエンドエンジニア · Vue 3 & TypeScript',
    desc: 'Vue.js、React、TypeScript の経験 5 年以上のフロントエンド開発者。レガシーシステムのモダナイズと、AI・テスト・コードレビューによる迅速な開発が強みです。リモート勤務とフリーランス案件を歓迎します。',
  },
  errorBoundary: { title: '問題が発生しました。', retry: 'もう一度試す' },
  nav: {
    work: 'ポートフォリオ',
    about: '概要',
    services: 'サービス',
    career: '経歴',
    contact: '連絡先',
    menu: 'メニュー',
  },
  a11y: {
    skipToContent: 'メインコンテンツへ移動',
    selectLanguage: '言語を選択',
    languageSelection: '言語選択',
  },
  hero: {
    title: 'フロントエンドエンジニア',
    subtitle: 'Vue.js & TypeScript',
    desc: 'Vue.js、React、TypeScript で 5 年以上 UI を開発。現在は自分のプロダクト DIA を作りながらフルスタックを目指しています。',
    cta: '相談する',
    badge: 'リモート勤務・フリーランス募集中',
  },
  about: {
    quote: '良い仕事は、テストされ、確認され、きちんと届けられる。',
    bio: 'Ricardo Camilo です。Vue.js、React、TypeScript の経験が 5 年以上あるフロントエンド開発者です。レガシーシステムのモダナイズを手がけ、Ruby on Rails と PostgreSQL で自ら開発し本番運用しているプロダクト DIA でフルスタックにも領域を広げています。',
    details:
      'AI エージェントで開発を加速しつつ、本番に出るすべてのコードを自分でレビュー・テストし、責任を持っています。',
    stats: { exp: '5 年以上', projects: '20+', eng: '英語 C1' },
    statsLabels: { exp: '経験', projects: 'プロジェクト', eng: '習熟度' },
    portraitAlt: 'リカルド・カミロのポートレート',
  },
  services: {
    s1: {
      title: 'Vue.js および React 開発',
      desc: 'Vue 3、Next.js、Nuxt を使用した堅牢なアプリケーション。クリーンでテスト済みのコード、スケール対応可能。',
    },
    s2: {
      title: 'レガシーシステムの近代化',
      desc: 'レガシーシステムを Vue 3 や TypeScript などのモダンなスタックに移行する専門知識。',
    },
    s3: {
      title: 'パフォーマンスと SEO',
      desc: '速く、アクセシブルで、検索エンジンで見つけやすいページ。',
    },
  },
  skills: { title: 'テクノロジー', subtitle: '& ツール' },
  work: {
    title: '厳選された',
    subtitle: '作品',
    viewAll: '完全な GitHub を表示',
    viewProject: 'プロジェクトを見る',
    viewFullSize: 'フルサイズ表示',
    projectCategory: 'プロジェクトカテゴリ',
    featured: 'メインプロジェクト',
    projects: {
      dia: '私のメインプロジェクト。初期設定で非公開の夢日記とコミュニティです。夢どうしのつながりを表示し、AI による考察を提供します。Ruby on Rails と PostgreSQL で開発し、自動テストと CI を備えています。',
      'itu-pneus': 'タイヤ販売店のサイト。サービス、特価情報、問い合わせ先を掲載。',
      'edificio-canada': 'ブラジル、ベロオリゾンテの集合住宅のランディングページ。',
      'pomodoro-claw': 'セッションを終えるたびにコレクションが増えるポモドーロタイマー。',
      'tree-ascension': 'Canvas で描いた、ブラウザで遊べる放置系タワーディフェンス。',
      savana: 'カートとグローバルステートを備えた、2 言語対応ペットショップの学習作品。',
      'breath-natural': 'カート、翻訳、API データを備えた植物ショップの学習作品。',
      'food-hut': 'Figma のデザインから作った、フードデリバリーのランディングページの学習作品。',
      ambrosia:
        'りんごの品種を紹介するインタラクティブな記事。Rust で書き、WebAssembly にコンパイル。',
    },
  },
  career: {
    title: '職歴',
    subtitle: '経歴',
    present: '現在',
    timeline: [
      {
        id: 1,
        period: '2025年11月 — 現在',
        company: 'Consir Informática',
        role: 'フロントエンドエンジニア',
        desc: '社内の旧システムを Pinia と PWA を使って Vue 3 と TypeScript へ移行。テストと CI で確認しながら、日常的に AI エージェントを活用しています。',
        tags: ['Vue 3', 'TypeScript', 'Pinia', 'PWA'],
      },
      {
        id: 2,
        period: '2025年7月 — 2025年11月',
        company: 'Consir Informática',
        role: 'ミドルフロントエンドエンジニア',
        desc: 'Vue.js と TypeScript による業務システムの開発と保守。',
        tags: ['Vue.js', 'TypeScript', 'Enterprise'],
      },
      {
        id: 3,
        period: '2025年1月 — 2025年7月',
        company: 'Freelance',
        role: 'フロントエンドコンサルタント',
        desc: 'Itu Pneus や RvOne などのクライアント向けに、パフォーマンスと SEO に配慮したサイトやツールを制作。',
        tags: ['Next.js 15', 'SEO', 'コンサルティング'],
      },
      {
        id: 4,
        period: '2021年10月 — 2024年12月',
        company: 'Labi9 Tecnologia',
        role: 'フロントエンドデベロッパー',
        desc: 'フィンテックエコシステムで3年以上。React、Qwik、Nuxtを使用した複雑なインターフェースの開発。',
        tags: ['React', 'Nuxt', 'Fintech'],
      },
      {
        id: 5,
        period: '2019',
        company: 'SIALOG Software',
        role: 'テクニカルインターン',
        desc: 'ロジスティクス向けのRuby on RailsとJasperReportsの基礎。',
        tags: ['Ruby on Rails', 'Git'],
      },
    ],
  },
  certs: {
    title: '表彰',
    subtitle: 'および認定資格',
    proficiency: '英語力',
    certificate: 'EF SET 認定証',
    level: 'C1 上級',
  },
  cta: {
    title: 'デジタルプロダクトを',
    subtitle: 'アップグレード',
    desc: '求人やプロジェクトがありますか？必要なことを教えてください。お手伝いできる内容をお返事します。',
    button: 'メールを送信',
    whatsapp: 'WhatsApp で連絡',
    whatsappMessage:
      'こんにちは、Ricardoさん。ポートフォリオを拝見しました。求人またはプロジェクトについてお話ししたいです。',
  },
  footer: {
    rights: '全著作権所有。',
    links: 'フッターリンク',
    github: 'GitHubプロフィールを開く',
    scrollTop: 'ページ上部へ戻る',
  },
}

export default translation
