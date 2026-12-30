import type { LanguageCode } from './constants/languages'
import type { TranslationContent } from './constants/translation-types'
import ReactDOM from 'react-dom/client'
import { DEFAULT_LANGUAGE, getLanguageFromPathname } from './lib/language-path'
import { loadTranslation } from './lib/translations'
import { Root } from './Root'
import './styles/main.css'
import { analytics } from './services/analytics'

analytics.init()

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {})
  })
}

/**
 * Hidrata o HTML pré-renderizado no build (scripts/generate-seo-pages.js). O primeiro
 * render precisa usar o idioma e a tradução da URL, como no build; sem HTML prévio
 * (por exemplo no `pnpm dev`), monta do zero.
 */
const mount = (
  rootElement: HTMLElement,
  initialLanguage: LanguageCode,
  initialTranslation?: TranslationContent,
): void => {
  const tree = <Root initialLanguage={initialLanguage} initialTranslation={initialTranslation} />
  if (rootElement.hasChildNodes()) {
    ReactDOM.hydrateRoot(rootElement, tree)
  } else {
    ReactDOM.createRoot(rootElement).render(tree)
  }
}

const rootElement = document.getElementById('root')
if (rootElement) {
  const pathLanguage = getLanguageFromPathname(globalThis.location.pathname)
  if (pathLanguage) {
    loadTranslation(pathLanguage)
      .then(translation => mount(rootElement, pathLanguage, translation))
      // Sem o chunk do idioma, o App carrega a tradução (ou o inglês) depois de montar
      .catch(() => {
        rootElement.replaceChildren()
        mount(rootElement, pathLanguage)
      })
  } else {
    mount(rootElement, DEFAULT_LANGUAGE)
  }
}
