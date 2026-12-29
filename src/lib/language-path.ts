import { LANGUAGES, type LanguageCode } from '../constants/languages'

/** Idioma padrão, servido na raiz do site. */
export const DEFAULT_LANGUAGE: LanguageCode = 'pt'

const SUPPORTED_CODES = new Set<string>(LANGUAGES.map(language => language.code))
const LANGUAGE_PATH_PATTERN = /^\/([a-z]{2})\/?$/

/** Idioma definido pelo caminho (`/en/`), ou `null` para a raiz e caminhos desconhecidos. */
export const getLanguageFromPathname = (pathname: string): LanguageCode | null => {
  const code = LANGUAGE_PATH_PATTERN.exec(pathname)?.[1]
  if (!code || code === DEFAULT_LANGUAGE || !SUPPORTED_CODES.has(code)) return null
  return code as LanguageCode
}

/** URL canônica de um idioma. `siteUrl` pode terminar com barra. */
export const getLanguageUrl = (siteUrl: string, code: LanguageCode): string => {
  const base = siteUrl.replace(/\/+$/, '')
  return code === DEFAULT_LANGUAGE ? `${base}/` : `${base}/${code}/`
}
