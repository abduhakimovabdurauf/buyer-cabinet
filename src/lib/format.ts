/** Неразрывный пробел: число не отрывается от единицы измерения. */
const NBSP = '\u00a0'

/** Единственное место, где копейки переводятся в рубли. Копейки показываем, только если они есть. */
export function formatRubles(kopecks: number): string {
  const fractionDigits = kopecks % 100 === 0 ? 0 : 2

  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(kopecks / 100)
}

export function formatQuantity(quantity: number, unit: string): string {
  return `${quantity}${NBSP}${unit}`
}
