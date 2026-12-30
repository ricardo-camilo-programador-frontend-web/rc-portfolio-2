/**
 * Número do WhatsApp em formato internacional, só dígitos: DDI 55, DDD 14 e o número.
 * O wa.me não aceita "+", espaços, parênteses nem hífens.
 */
const WHATSAPP_NUMBER = '5514996765389'

/** Link que abre a conversa no WhatsApp com a mensagem já escrita. */
export const buildWhatsAppUrl = (message: string): string =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
