import type { MouseEvent } from 'react'

/**
 * Número do WhatsApp em formato internacional, só dígitos: DDI 55, DDD 14 e o número.
 * O wa.me não aceita "+", espaços, parênteses nem hífens.
 */
const WHATSAPP_NUMBER = '5514996765389'

/**
 * Link que abre a conversa no WhatsApp com a mensagem já escrita.
 * É o link universal recomendado pela Meta e o que fica no HTML pré-renderizado.
 */
export const buildWhatsAppUrl = (message: string): string =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

/**
 * Intent do Android para o esquema whatsapp://, sem fixar o pacote do app.
 * Assim o próprio sistema abre o WhatsApp comum ou o Business (ou pergunta, se
 * houver os dois). Sem nenhum app instalado, o navegador segue para o wa.me.
 */
const buildAndroidIntentUrl = (waMeUrl: string): string => {
  const text = new URL(waMeUrl).searchParams.get('text') ?? ''
  const query = `phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(text)}`
  return `intent://send/?${query}#Intent;scheme=whatsapp;S.browser_fallback_url=${encodeURIComponent(waMeUrl)};end`
}

/**
 * Navegadores embutidos (WebView do Android, Instagram, Facebook, LinkedIn) podem
 * não tratar intent://, e o fallback só roda no Chrome. Neles o wa.me continua.
 */
const EMBEDDED_BROWSER_PATTERN = /; wv\)|FBAN|FBAV|Instagram|LinkedInApp/i

const canUseAndroidIntent = (): boolean => {
  const { userAgent } = navigator
  return /Android/i.test(userAgent) && !EMBEDDED_BROWSER_PATTERN.test(userAgent)
}

const hasModifierKey = (event: MouseEvent<HTMLAnchorElement>): boolean =>
  event.metaKey || event.ctrlKey || event.shiftKey || event.altKey

/**
 * No navegador do Android, troca o wa.me pelo intent na hora do clique. O href continua wa.me
 * para buscadores, para o HTML sem JavaScript e para não quebrar a hidratação.
 */
export const handleWhatsAppClick = (event: MouseEvent<HTMLAnchorElement>): void => {
  if (event.defaultPrevented || event.button !== 0 || hasModifierKey(event)) return
  if (!canUseAndroidIntent()) return

  event.preventDefault()
  window.location.href = buildAndroidIntentUrl(event.currentTarget.href)
}
