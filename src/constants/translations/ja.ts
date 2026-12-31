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
    desc: 'Vue.js、React、TypeScriptでインターフェースを5年以上作っています。仕事以外では、自分のRuby on Rails製プロダクトDIAを、データベースから画面まで作っています。',
    cta: '相談する',
    badge: 'リモート勤務・フリーランス募集中',
  },
  about: {
    quote: 'ちゃんと動いて、ほかの人も保守できるものを届けるのが好きです。',
    bio: 'Ricardo Camiloです。Vue.js、React、TypeScriptで5年以上フロントエンド開発をしています。仕事ではレガシーシステムをVue 3へ移行中です。仕事以外では、Ruby on RailsとPostgreSQLで作った自分のプロダクトDIAを運用しています。',
    details: '時間を節約するために毎日AIエージェントを使いますが、本番に出るものはすべて自分で読み、テストし、結果に責任を持ちます。',
    stats: { exp: '5 年以上', projects: '20+', eng: '英語 C1' },
    statsLabels: { exp: '経験', projects: 'プロジェクト', eng: '習熟度' },
    portraitAlt: 'リカルド・カミロのポートレート',
  },
  services: {
    s1: {
      title: 'Vue 3・TypeScriptへの移行',
      desc: 'Vue 2やjQueryで書かれた古いシステムを、動いている部分を壊さずに少しずつVue 3とTypeScriptへ移行します。',
    },
    s2: {
      title: '業務に合わせた社内ツール',
      desc: 'チームがスプレッドシートと手作業に追われているなら、それを解決するシンプルなシステムを作ります。',
    },
    s3: {
      title: '高速でSEOに強いサイト',
      desc: 'Next.jsやNuxtで作る、表示が速くGoogleに出てくるランディングページとサイト。',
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
    studies: '学習プロジェクト',
    projects: {
      dia: 'メインのプロジェクトです。コミュニティ付きの夢日記で、初期設定は非公開。夢同士のつながりを見せ、AIによる振り返りを届けます。Ruby on RailsとPostgreSQLで、テストとCI付きで作りました。',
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
        period: '2025年7月 — 現在',
        company: 'Consir Informática',
        role: 'フロントエンドエンジニア',
        desc: 'レガシーシステムをPiniaとPWAを使ってVue 3とTypeScriptへ移行し、フロントエンドとAPIの両方にまたがる修正を担当しています。AIエージェントを毎日使い、すべてのリリースでテストとコードレビューを行っています。',
        tags: ['Vue 3', 'TypeScript', 'Pinia', 'PWA'],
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
    title: '作りたいものが',
    subtitle: 'ありますか？',
    desc: '求人でもフリーランスの案件でも、必要なことを教えてください。どう手伝えるかをお返事します。',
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
