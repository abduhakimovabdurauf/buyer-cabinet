import type { Invoice } from '../domain/types'

/**
 * В order.json путь начинается с «/», то есть от корня домена. Присоединяем его к базовому
 * пути сборки, чтобы ссылка работала и при размещении в подпапке.
 * Полный адрес, который может прислать API, оставляем как есть.
 */
export function invoiceHref(invoice: Invoice, baseUrl: string): string {
  if (/^https?:\/\//i.test(invoice.url)) return invoice.url

  const base = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`
  return base + invoice.url.replace(/^\/+/, '')
}

export function invoiceFileName(invoice: Invoice): string {
  return `schet-${invoice.number}.pdf`
}
