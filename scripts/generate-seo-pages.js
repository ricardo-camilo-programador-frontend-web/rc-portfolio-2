import { execFileSync } from 'node:child_process'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer, loadEnv } from 'vite'

/**
 * Gera, depois de `vite build`, uma página HTML por idioma com o SEO já no HTML
 * inicial (title, description, canonical, hreflang, Open Graph, JSON-LD), a página
 * inteira pré-renderizada pelo React dentro do #root e um dist/sitemap.xml com os
 * alternates. O idioma padrão (pt) fica na raiz.
 *
 * Os valores de idioma e de URL vêm de src/ via o mesmo servidor do Vite,
 * para não duplicar a lista de idiomas nem o formato das URLs.
 */

const PROJECT_ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const DIST_DIR = join(PROJECT_ROOT, 'dist')
const SEO_START = '<!-- seo:start -->'
const SEO_END = '<!-- seo:end -->'
const DEFAULT_SITE_URL = 'https://ricardo-camilo-dev-frontend-web.netlify.app'
const DEFAULT_LANGUAGE = 'pt'
const OG_LOCALES = {
  en: 'en_US',
  zh: 'zh_CN',
  hi: 'hi_IN',
  es: 'es_ES',
  fr: 'fr_FR',
  ar: 'ar_AR',
  bn: 'bn_BD',
  pt: 'pt_BR',
  ru: 'ru_RU',
  ur: 'ur_PK',
  id: 'id_ID',
  de: 'de_DE',
  ja: 'ja_JP',
  mr: 'mr_IN',
  te: 'te_IN',
  tr: 'tr_TR',
  ta: 'ta_IN',
  vi: 'vi_VN',
  ko: 'ko_KR',
  it: 'it_IT',
}
const RTL_LANGUAGES = new Set(['ar', 'ur'])
// Perfis usados quando as variáveis VITE_* não estão definidas no ambiente do build
const FALLBACK_PROFILE_URLS = [
  'https://www.linkedin.com/in/ricardo-camilo-programador-frontend-web-developer/',
  'https://github.com/ricardo-camilo-programador-frontend-web',
  'https://instagram.com/ricardo.camilo.dev/',
]
const PROFILE_ENV_KEYS = [
  'VITE_LINKEDIN_URL',
  'VITE_GITHUB_URL',
  'VITE_X_URL',
  'VITE_YOUTUBE_URL',
  'VITE_WORKANA_URL',
  'VITE_99FREELAS_URL',
  'VITE_INSTAGRAM_URL',
]

const escapeHtml = value =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')

const serializeJsonLd = value => JSON.stringify(value, null, 2).replaceAll('<', '\\u003c')

const withSourceModules = async run => {
  const server = await createServer({
    configFile: false,
    root: PROJECT_ROOT,
    logLevel: 'error',
    appType: 'custom',
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true, include: [] },
  })
  try {
    const languages = await server.ssrLoadModule('/src/constants/languages.ts')
    const languagePath = await server.ssrLoadModule('/src/lib/language-path.ts')
    const data = await server.ssrLoadModule('/src/constants/data.ts')
    const { renderPage } = await server.ssrLoadModule('/src/prerender.tsx')
    const translations = new Map()
    for (const language of languages.LANGUAGES) {
      const { default: translation } = await server.ssrLoadModule(
        `/src/constants/translations/${language.code}.ts`,
      )
      if (!translation?.seo?.title || !translation?.seo?.desc) {
        throw new Error(`Translation "${language.code}" has no seo.title/seo.desc`)
      }
      translations.set(language.code, translation)
    }
    return await run({
      languages: languages.LANGUAGES,
      getLanguageUrl: languagePath.getLanguageUrl,
      projects: [data.FEATURED_PROJECT, ...data.PROJECTS],
      renderPage,
      translations,
    })
  } finally {
    await server.close()
  }
}

/** `@handle` a partir de uma URL do X/Twitter, ou `null` se a URL não tiver um perfil. */
const getXHandle = xUrl => {
  try {
    const { hostname, pathname } = new URL(xUrl)
    if (!/^(www\.)?(x|twitter)\.com$/.test(hostname)) return null
    const handle = pathname.split('/').find(Boolean)
    return handle && /^\w{1,15}$/.test(handle) ? `@${handle}` : null
  } catch {
    return null
  }
}

/** Data do último commit (AAAA-MM-DD); sem git, a data do build. */
const getLastModifiedDate = () => {
  try {
    const date = execFileSync('git', ['log', '-1', '--format=%cs'], {
      cwd: PROJECT_ROOT,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim()
    if (/^\d{4}-\d{2}-\d{2}$/.test(date)) return date
  } catch {
    // sem git no ambiente de build
  }
  return new Date().toISOString().slice(0, 10)
}

const buildHeadTags = ({
  language,
  translation,
  urls,
  ogImageUrl,
  siteUrl,
  profileUrls,
  xHandle,
  projects,
}) => {
  const { title, desc } = translation.seo
  const url = urls[language.code]
  const personId = `${siteUrl}/#person`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${url}#profile`,
        url,
        name: title,
        description: desc,
        inLanguage: language.code,
        isPartOf: { '@id': `${siteUrl}/#website` },
        mainEntity: { '@id': personId },
        hasPart: projects.map(project => ({ '@id': `${siteUrl}/#project-${project.id}` })),
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: 'Ricardo Camilo',
        url: `${siteUrl}/`,
        image: `${siteUrl}/images/ricardo-camilo-portfolio-hero.webp`,
        jobTitle: translation.hero.title,
        description: desc,
        address: { '@type': 'PostalAddress', addressCountry: 'BR' },
        knowsLanguage: ['pt-BR', 'en'],
        sameAs: profileUrls,
        knowsAbout: [
          'Vue.js',
          'TypeScript',
          'React',
          'Next.js',
          'Nuxt',
          'Node.js',
          'Frontend Architecture',
          'PWA',
          'Performance Optimization',
        ],
        worksFor: { '@type': 'Organization', name: 'Consir Informática' },
      },
      ...projects.map(project => ({
        '@type': 'CreativeWork',
        '@id': `${siteUrl}/#project-${project.id}`,
        name: project.title,
        url: project.link,
        image: `${siteUrl}${project.image}`,
        description: translation.work.projects[project.id],
        keywords: project.tags.join(', '),
        dateCreated: project.year,
        inLanguage: language.code,
        author: { '@id': personId },
      })),
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: 'Ricardo Camilo Portfolio',
        description: desc,
        publisher: { '@id': personId },
        inLanguage: language.code,
      },
    ],
  }
  const hreflangTags = Object.entries(urls).map(
    ([code, href]) => `<link rel="alternate" hreflang="${code}" href="${escapeHtml(href)}">`,
  )

  return [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="title" content="${escapeHtml(title)}">`,
    `<meta name="description" content="${escapeHtml(desc)}">`,
    '<meta name="author" content="Ricardo Camilo">',
    '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">',
    `<link rel="canonical" href="${escapeHtml(url)}">`,
    ...hreflangTags,
    `<link rel="alternate" hreflang="x-default" href="${escapeHtml(urls[DEFAULT_LANGUAGE])}">`,
    '<meta property="og:type" content="website">',
    `<meta property="og:url" content="${escapeHtml(url)}">`,
    `<meta property="og:title" content="${escapeHtml(title)}">`,
    `<meta property="og:description" content="${escapeHtml(desc)}">`,
    `<meta property="og:locale" content="${OG_LOCALES[language.code]}">`,
    '<meta property="og:site_name" content="Ricardo Camilo Portfolio">',
    `<meta property="og:image" content="${escapeHtml(ogImageUrl)}">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    `<meta property="og:image:alt" content="${escapeHtml(title)}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:url" content="${escapeHtml(url)}">`,
    ...(xHandle
      ? [
          `<meta name="twitter:site" content="${escapeHtml(xHandle)}">`,
          `<meta name="twitter:creator" content="${escapeHtml(xHandle)}">`,
        ]
      : []),
    `<meta name="twitter:title" content="${escapeHtml(title)}">`,
    `<meta name="twitter:description" content="${escapeHtml(desc)}">`,
    `<meta name="twitter:image" content="${escapeHtml(ogImageUrl)}">`,
    `<meta name="twitter:image:alt" content="${escapeHtml(title)}">`,
    `<script type="application/ld+json">\n${serializeJsonLd(jsonLd)}\n</script>`,
  ].join('\n    ')
}

const buildPageHtml = ({ template, language, appHtml, headOptions }) => {
  const htmlTag = `<html lang="${DEFAULT_LANGUAGE}"`
  if (!template.includes(htmlTag)) throw new Error(`index.html is missing "${htmlTag}"`)
  if (!template.includes('<div id="root"></div>'))
    throw new Error('index.html is missing <div id="root"></div>')

  const dir = RTL_LANGUAGES.has(language.code) ? ' dir="rtl"' : ''
  const headTags = buildHeadTags({ language, ...headOptions })
  // Página inteira para crawlers e prévias de link; o React hidrata este HTML no navegador.
  const initialContent = `<div id="root">${appHtml}</div>`

  const start = template.indexOf(SEO_START)
  const end = template.indexOf(SEO_END)
  if (start === -1 || end === -1 || end < start)
    throw new Error('index.html is missing the seo markers')

  const withHead =
    template.slice(0, start)
    + `${SEO_START}\n    ${headTags}\n    ${SEO_END}`
    + template.slice(end + SEO_END.length)
  return withHead
    .replace(htmlTag, () => `<html lang="${language.code}"${dir}`)
    .replace('<div id="root"></div>', () => initialContent)
}

const buildSitemap = ({ languages, urls, lastmod }) => {
  const defaultUrl = urls[DEFAULT_LANGUAGE]
  const entries = languages.map(language => {
    const alternates = [
      ...Object.entries(urls).map(
        ([code, href]) =>
          `    <xhtml:link rel="alternate" hreflang="${code}" href="${escapeHtml(href)}"/>`,
      ),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeHtml(defaultUrl)}"/>`,
    ]
    const priority = language.code === DEFAULT_LANGUAGE ? '1.0' : '0.9'
    return [
      '  <url>',
      `    <loc>${escapeHtml(urls[language.code])}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      '    <changefreq>monthly</changefreq>',
      `    <priority>${priority}</priority>`,
      ...alternates,
      '  </url>',
    ].join('\n')
  })
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n')
}

const main = async () => {
  const env = loadEnv('production', PROJECT_ROOT, 'VITE_')
  const configuredSiteUrl = env.VITE_PORTFOLIO_URL?.trim()
  if (!configuredSiteUrl) {
    console.warn(
      `⚠️ VITE_PORTFOLIO_URL não definido; usando ${DEFAULT_SITE_URL} nas URLs canônicas.`,
    )
  }
  const siteUrl = (configuredSiteUrl || DEFAULT_SITE_URL).replace(/\/+$/, '')
  const ogImageUrl = `${siteUrl}/og-image.png`

  const profileUrls = PROFILE_ENV_KEYS.map(key => env[key]?.trim()).filter(Boolean)
  const xHandle = getXHandle(env.VITE_X_URL?.trim() ?? '')
  const template = await readFile(join(DIST_DIR, 'index.html'), 'utf8')

  const languageCount = await withSourceModules(
    async ({ languages, getLanguageUrl, projects, renderPage, translations }) => {
      const urls = Object.fromEntries(
        languages.map(language => [language.code, getLanguageUrl(siteUrl, language.code)]),
      )
      for (const language of languages) {
        const translation = translations.get(language.code)
        const appHtml = await renderPage(language.code, translation)
        if (!appHtml.includes('id="main-content"'))
          throw new Error(`Pre-render of "${language.code}" has no #main-content`)
        if (appHtml.includes('<template'))
          throw new Error(`Pre-render of "${language.code}" left a Suspense boundary pending`)
        const html = buildPageHtml({
          template,
          language,
          appHtml,
          headOptions: {
            translation,
            urls,
            ogImageUrl,
            siteUrl,
            profileUrls: profileUrls.length > 0 ? profileUrls : FALLBACK_PROFILE_URLS,
            xHandle,
            projects,
          },
        })
        const outputPath =
          language.code === DEFAULT_LANGUAGE
            ? join(DIST_DIR, 'index.html')
            : join(DIST_DIR, language.code, 'index.html')
        await mkdir(dirname(outputPath), { recursive: true })
        await writeFile(outputPath, html)
      }
      await writeFile(
        join(DIST_DIR, 'sitemap.xml'),
        buildSitemap({ languages, urls, lastmod: getLastModifiedDate() }),
      )
      return languages.length
    },
  )
  console.log(`✅ SEO pages generated for ${languageCount} languages (${siteUrl})`)
}

main().catch(error => {
  console.error('❌ Failed to generate SEO pages:', error.message)
  process.exit(1)
})
