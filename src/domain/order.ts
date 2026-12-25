import type { Invoice, Offer, Order, OrderItem, Payer } from './types'

/** Форма order.json и ответа API: у неподобранной позиции поля поставщика равны null. */
interface OrderItemJson {
  id: number
  clientName: string
  supplierName: string | null
  supplierSku: string | null
  quantity: number
  unit: string
  unitPriceKopecks: number | null
  lineTotalKopecks: number | null
  shippingEta: string | null
  /** Чем предложение отличается от заявки. */
  note?: string | null
}

export interface OrderJson {
  number: string
  payer: Payer
  invoice: Invoice
  items: OrderItemJson[]
}

function toOffer(item: OrderItemJson): Offer | null {
  const { supplierName, supplierSku, unitPriceKopecks, lineTotalKopecks, shippingEta } = item

  if (
    supplierName === null ||
    supplierSku === null ||
    unitPriceKopecks === null ||
    lineTotalKopecks === null
  ) {
    return null
  }

  return { name: supplierName, sku: supplierSku, unitPriceKopecks, lineTotalKopecks, shippingEta }
}

/** Приводит order.json к модели приложения: четыре nullable-поля превращаются в одно `offer`. */
export function toOrder(json: OrderJson): Order {
  return {
    number: json.number,
    payer: json.payer,
    invoice: json.invoice,
    items: json.items.map((item) => ({
      id: item.id,
      clientName: item.clientName,
      quantity: item.quantity,
      unit: item.unit,
      offer: toOffer(item),
      note: item.note ?? null,
    })),
  }
}

/** Сумма в копейках. Позиции без предложения пропускаются, а не считаются нулём. */
export function sumOffersKopecks(items: OrderItem[]): number {
  return items.reduce((sum, { offer }) => (offer ? sum + offer.lineTotalKopecks : sum), 0)
}
