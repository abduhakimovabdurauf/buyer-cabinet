import { ITEM_NOTES } from '../data/itemNotes'
import orderJson from '../data/order.json'
import { toOrder } from '../domain/order'
import type { OrderJson } from '../domain/order'
import type { Order } from '../domain/types'

/** Локальные данные прототипа вместе с пояснениями, которых нет в исходном order.json. */
const localOrder: OrderJson = {
  ...orderJson,
  items: orderJson.items.map((item) => ({ ...item, note: ITEM_NOTES[item.id] ?? null })),
}

/** Проверяем только основу ответа: чужой JSON или страница с ошибкой не должны дойти до экрана. */
function isOrderJson(value: unknown): value is OrderJson {
  if (typeof value !== 'object' || value === null) return false
  const { number, payer, invoice, items } = value as Record<string, unknown>

  return (
    typeof number === 'string' &&
    typeof payer === 'object' &&
    payer !== null &&
    typeof invoice === 'object' &&
    invoice !== null &&
    Array.isArray(items)
  )
}

/**
 * Единственное место, которое знает, откуда берётся заявка.
 * Без адреса возвращает локальные данные, с адресом запрашивает API с тем же форматом, что order.json.
 */
export async function loadOrder(url: string | undefined, signal?: AbortSignal): Promise<Order> {
  if (!url) return toOrder(localOrder)

  const response = await fetch(url, { signal, headers: { Accept: 'application/json' } })
  if (!response.ok) throw new Error(`API вернул статус ${response.status}`)

  const json: unknown = await response.json()
  if (!isOrderJson(json)) throw new Error('Ответ API не похож на заявку')
  return toOrder(json)
}
