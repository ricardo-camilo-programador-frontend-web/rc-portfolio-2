import type { LanguageCode } from '../constants/languages'
import type { TranslationContent } from '../constants/translation-types'

/** Carrega a tradução de um idioma sob demanda (um chunk por idioma). */
export const loadTranslation = (code: LanguageCode): Promise<TranslationContent> =>
  import(`../constants/translations/${code}.ts`).then(m => m.default)

// Inglês como reserva quando o chunk de um idioma não carrega
let englishFallback: Promise<TranslationContent> | null = null
export const getEnglishFallback = (): Promise<TranslationContent> => {
  englishFallback ??= import('../constants/translations/en.ts').then(m => m.default)
  return englishFallback
}
