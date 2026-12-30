import type { LanguageCode } from './constants/languages'
import type { TranslationContent } from './constants/translation-types'
import { prerender } from 'react-dom/static'
import { Root } from './Root'

// Dicas de recurso que o React põe no início quando renderiza só um trecho; o index.html já
// faz o preload da foto do hero no <head>, e fora dele elas ficariam dentro do #root.
const LEADING_RESOURCE_HINTS = /^(?:<link [^>]*\/>)+/

/**
 * Renderiza a página inteira de um idioma em HTML estático, esperando os componentes
 * `lazy()`. Usado só no build, por scripts/generate-seo-pages.js.
 */
export const renderPage = async (
  initialLanguage: LanguageCode,
  initialTranslation: TranslationContent,
): Promise<string> => {
  const { prelude } = await prerender(
    <Root initialLanguage={initialLanguage} initialTranslation={initialTranslation} />,
    // Sem limite, cada Suspense concluído sai no lugar, em vez de um fallback trocado por script
    { progressiveChunkSize: Number.POSITIVE_INFINITY },
  )
  const html = await new Response(prelude).text()
  return html.replace(LEADING_RESOURCE_HINTS, '')
}
