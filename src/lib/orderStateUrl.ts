import { DEFAULT_STATE_ID, ORDER_STATES } from '../domain/orderStates'
import type { OrderStateId } from '../domain/orderStates'

function isOrderStateId(value: string): value is OrderStateId {
  // hasOwn, а не `in`: иначе ?state=toString прошёл бы проверку через прототип объекта.
  return Object.hasOwn(ORDER_STATES, value)
}

/** Читает состояние из строки запроса. Неизвестное или пустое значение даёт состояние по умолчанию. */
export function readOrderStateId(search: string): OrderStateId {
  const value = new URLSearchParams(search).get('state')
  return value !== null && isOrderStateId(value) ? value : DEFAULT_STATE_ID
}
