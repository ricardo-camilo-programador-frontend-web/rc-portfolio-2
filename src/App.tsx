import type { FC } from 'react'
import type { FooterProps } from './components/Footer'
import type { TranslationContent } from './constants/translation-types'
import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react'
import { Hero } from './components/Hero'
import { Navigation } from './components/Navigation'
import { buildWhatsAppUrl } from './constants/contact'
import { FEATURED_PROJECT, PROJECTS, USER_PHOTO } from './constants/data'
import { env } from './constants/env'
import { LANGUAGES, type LanguageCode } from './constants/languages'
import portugueseTranslation from './constants/translations/pt'
import {
  DEFAULT_LANGUAGE,
  getLanguageFromPathname,
  getLanguagePath,
  getLanguageUrl,
  isLanguageRootPath,
} from './lib/language-path'
import { getEnglishFallback, loadTranslation } from './lib/translations'
import { analytics } from './services/analytics'

const About = lazy(() => import('./components/About').then(m => ({ default: m.About })))
const Career = lazy(() => import('./components/Career').then(m => ({ default: m.Career })))
const Certificates = lazy(() =>
  import('./components/Certificates').then(m => ({ default: m.Certificates })),
)
const CTA = lazy(() => import('./components/CTA').then(m => ({ default: m.CTA })))
const Footer = lazy<FC<FooterProps>>(() =>
  import('./components/Footer').then(m => ({ default: m.Footer })),
)
const Projects = lazy(() => import('./components/Projects').then(m => ({ default: m.Projects })))
const Services = lazy(() => import('./components/Services').then(m => ({ default: m.Services })))
const Skills = lazy(() => import('./components/Skills').then(m => ({ default: m.Skills })))

const VALID_LANG_CODES = new Set<string>(LANGUAGES.map(l => l.code))
const BASE_URL = env.portfolioUrl
const OG_IMAGE_URL = `${BASE_URL}/og-image.png`

const OG_LOCALES: Record<LanguageCode, string> = {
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

const setMetaProperty = (property: string, content: string): void => {
  const selector = `meta[property="${property}"]`
  const existingMeta = document.querySelector(selector)
  const meta = existingMeta ?? document.createElement('meta')

  meta.setAttribute('property', property)
  meta.setAttribute('content', content)

  if (!existingMeta) {
    document.head.appendChild(meta)
  }
}

const languageUrl = (langCode: LanguageCode): string =>
  getLanguageUrl(BASE_URL || globalThis.location.origin, langCode)

/** Alinha o caminho ao idioma exibido, sem mexer em outras rotas. */
const syncLanguagePath = (langCode: LanguageCode, mode: 'push' | 'replace'): void => {
  const { pathname, search, hash } = globalThis.location
  const target = getLanguagePath(langCode)
  if (pathname === target || !isLanguageRootPath(pathname)) return
  const historyMethod = mode === 'push' ? 'pushState' : 'replaceState'
  globalThis.history[historyMethod](null, '', `${target}${search}${hash}`)
}

const setCanonicalUrl = (url: string): void => {
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', url)
}

const updateOpenGraphMeta = (translation: TranslationContent, langCode: LanguageCode): void => {
  setMetaProperty('og:url', languageUrl(langCode))
  setMetaProperty('og:title', translation.seo.title)
  setMetaProperty('og:description', translation.seo.desc)
  setMetaProperty('og:image', OG_IMAGE_URL)
  setMetaProperty('og:image:width', '1200')
  setMetaProperty('og:image:height', '630')
  setMetaProperty('og:image:alt', translation.seo.title)
  setMetaProperty('og:locale', OG_LOCALES[langCode])
}

const INITIAL_TRANSLATION: TranslationContent = portugueseTranslation

interface LoadingFallbackProps {
  height?: string
}

const LoadingFallback: FC<LoadingFallbackProps> = ({ height = 'h-96' }) => (
  <output
    className={`${height} flex items-center justify-center`}
    aria-label="Loading"
    aria-live="polite"
  >
    <div className="w-8 h-8 border-2 border-[#E5D5C0]/30 border-t-[#E5D5C0] rounded-full animate-spin" />
    <span className="sr-only">Loading...</span>
  </output>
)

export interface AppProps {
  /** Idioma da página no primeiro render; precisa ser o mesmo no build e na hidratação. */
  initialLanguage?: LanguageCode
  /** Tradução já carregada de `initialLanguage`, para o HTML pré-renderizado sair no idioma certo. */
  initialTranslation?: TranslationContent
}

const App: FC<AppProps> = ({
  initialLanguage = DEFAULT_LANGUAGE,
  initialTranslation = INITIAL_TRANSLATION,
}) => {
  const [langCode, setLangCode] = useState<LanguageCode>(initialLanguage)
  const [isLangOpen, setIsLangOpen] = useState(false)
  const [t, setT] = useState<TranslationContent>(initialTranslation)

  useEffect(() => {
    const pathLang = getLanguageFromPathname(globalThis.location.pathname)
    if (pathLang) {
      setLangCode(pathLang)
      return
    }
    // Sem escolha salva, a raiz fica em português: o idioma do navegador não muda a URL nem o canonical.
    const stored = localStorage.getItem('lang') as LanguageCode | null
    if (stored && VALID_LANG_CODES.has(stored)) {
      setLangCode(stored)
      syncLanguagePath(stored, 'replace')
    }
  }, [])

  useEffect(() => {
    const handlePopState = (): void => {
      const { pathname } = globalThis.location
      if (!isLanguageRootPath(pathname)) return
      setLangCode(getLanguageFromPathname(pathname) ?? DEFAULT_LANGUAGE)
    }

    globalThis.addEventListener('popstate', handlePopState)
    return () => globalThis.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    let stale = false
    loadTranslation(langCode)
      .catch(() => getEnglishFallback())
      .then(data => {
        if (!stale) {
          setT(data)
          // Apply DOM/SEO updates immediately with correct translation data
          localStorage.setItem('lang', langCode)
          document.documentElement.lang = langCode
          document.title = data.seo.title
          const descTag = document.querySelector('meta[name="description"]')
          if (descTag) descTag.setAttribute('content', data.seo.desc)

          updateOpenGraphMeta(data, langCode)

          // hreflang e canonical por idioma são gerados no build (scripts/generate-seo-pages.js)
          setCanonicalUrl(languageUrl(langCode))
        }
      })
      .catch(() => {
        // Both target and English fallback failed — keep INITIAL_TRANSLATION
        if (import.meta.env.DEV) {
          console.warn(`Failed to load translation for "${langCode}" and English fallback`)
        }
      })
    return () => {
      stale = true
    }
  }, [langCode])

  // RTL direction change — separate from translation load since it depends only on langCode
  useEffect(() => {
    const isRtl = ['ar', 'ur'].includes(langCode)
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr'
    analytics.trackPageView(globalThis.location.hash || '/')
  }, [langCode])

  useEffect(() => {
    const handleHashChange = (): void => {
      analytics.trackNavigation(globalThis.location.hash.replace('#', '') || 'home')
    }

    globalThis.addEventListener('hashchange', handleHashChange)
    return () => globalThis.removeEventListener('hashchange', handleHashChange)
  }, [])

  const handleLangChange = useCallback((code: LanguageCode) => {
    localStorage.setItem('lang', code)
    document.documentElement.lang = code
    syncLanguagePath(code, 'push')
    setLangCode(code)
  }, [])

  const currentLang = useMemo(
    () => LANGUAGES.find(l => l.code === langCode) || LANGUAGES[0],
    [langCode],
  )
  const isRtl = useMemo(() => ['ar', 'ur'].includes(langCode), [langCode])
  const whatsappUrl = useMemo(() => buildWhatsAppUrl(t.cta.whatsappMessage), [t])

  return (
    <div
      className={`min-h-screen bg-[#0A0A0A] selection:bg-[#E5D5C0] selection:text-[#0A0A0A] ${isRtl ? 'font-serif text-right' : 'text-left'}`}
    >
      <Navigation
        nav={t.nav}
        a11y={t.a11y}
        currentLang={currentLang}
        languages={LANGUAGES}
        langCode={langCode}
        setLangCode={handleLangChange}
        isLangOpen={isLangOpen}
        setIsLangOpen={setIsLangOpen}
        whatsappLabel={t.cta.whatsapp}
        whatsappUrl={whatsappUrl}
        menuLabel={t.nav.menu}
      />

      <main id="main-content">
        <Hero
          title={t.hero.title}
          subtitle={t.hero.subtitle}
          description={t.hero.desc}
          cta={t.hero.cta}
          badge={t.hero.badge}
          userPhoto={USER_PHOTO}
          isRtl={isRtl}
        />

        <Suspense fallback={<LoadingFallback height="py-40" />}>
          <Services s1={t.services.s1} s2={t.services.s2} s3={t.services.s3} isRtl={isRtl} />
        </Suspense>

        <Suspense fallback={<LoadingFallback height="py-40" />}>
          <About
            quote={t.about.quote}
            bio={t.about.bio}
            details={t.about.details}
            stats={t.about.stats}
            statsLabels={t.about.statsLabels}
            portraitAlt={t.about.portraitAlt}
            userPhoto={USER_PHOTO}
            isRtl={isRtl}
          />
        </Suspense>

        <Suspense fallback={<LoadingFallback height="py-40" />}>
          <Certificates
            title={t.certs.title}
            subtitle={t.certs.subtitle}
            proficiency={t.certs.proficiency}
            certificate={t.certs.certificate}
            level={t.certs.level}
          />
        </Suspense>

        <Suspense fallback={<LoadingFallback height="py-40" />}>
          <Skills title={t.skills.title} subtitle={t.skills.subtitle} isRtl={isRtl} />
        </Suspense>

        <Suspense fallback={<LoadingFallback height="py-40" />}>
          <Projects
            title={t.work.title}
            subtitle={t.work.subtitle}
            viewAll={t.work.viewAll}
            viewProject={t.work.viewProject}
            viewFullSize={t.work.viewFullSize}
            projectCategory={t.work.projectCategory}
            featuredLabel={t.work.featured}
            studiesLabel={t.work.studies}
            descriptions={t.work.projects}
            featuredProject={FEATURED_PROJECT}
            projects={PROJECTS}
            isRtl={isRtl}
          />
        </Suspense>

        <Suspense fallback={<LoadingFallback height="py-40" />}>
          <Career
            title={t.career.title}
            subtitle={t.career.subtitle}
            timeline={t.career.timeline}
            isRtl={isRtl}
          />
        </Suspense>

        <Suspense fallback={<LoadingFallback height="py-40" />}>
          <CTA
            title={t.cta.title}
            subtitle={t.cta.subtitle}
            description={t.cta.desc}
            button={t.cta.button}
            whatsapp={t.cta.whatsapp}
            whatsappUrl={whatsappUrl}
            isRtl={isRtl}
          />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer footer={t.footer} />
      </Suspense>
    </div>
  )
}

export default App
