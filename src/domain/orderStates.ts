/**
 * Все состояния заявки описаны здесь. Тексты относятся к этапу, а не к конкретному
 * заказу: числа и названия товаров берутся из данных.
 */

export const STEPS = [
  { id: 'accepted', title: 'Принята' },
  { id: 'matching', title: 'Подбор' },
  { id: 'invoice', title: 'Счёт' },
  { id: 'preparing', title: 'Подготовка' },
  { id: 'shipped', title: 'Отгрузка' },
] as const

export type StepId = (typeof STEPS)[number]['id']

/** Оплата намеренно отделена от этапов: это другой процесс. */
export type PaymentStatus = 'unpaid' | 'paid'

export const PAYMENT_LABELS: Record<PaymentStatus, string> = {
  unpaid: 'Не оплачено',
  paid: 'Оплачено',
}

export interface OrderStateConfig {
  title: string
  /** Что происходит сейчас. */
  now: string
  /** Что будет дальше. */
  next: string
  /** Что нужно от покупателя: короткий ответ и пояснение. */
  buyerAction: { summary: string; details: string }
  step: StepId
  payment: PaymentStatus
  /** Что показать вместо предложения и цены у неподобранной позиции. */
  unmatchedItem: { status: string; note: string }
}

/** Новое состояние добавляется в этот тип, после чего TypeScript потребует его описание ниже. */
export type OrderStateId = 'matching'

export const DEFAULT_STATE_ID: OrderStateId = 'matching'

export const ORDER_STATES: Record<OrderStateId, OrderStateConfig> = {
  matching: {
    title: 'Подбираем товары',
    now: 'По готовым позициям уже есть цены и сроки отгрузки, они в списке ниже. Для остальных ищем товар у поставщиков.',
    next: 'Когда закончим подбор, обновим сумму и подготовим окончательный счёт. Если подходящего товара не найдётся, спросим, как поступить с этой позицией.',
    buyerAction: {
      summary: 'Пока ничего',
      details: 'Оплачивать рано: дождитесь окончательного счёта.',
    },
    step: 'matching',
    payment: 'unpaid',
    unmatchedItem: {
      status: 'Подбираем',
      note: 'Ищем товар у поставщиков. Цена и срок появятся после подбора.',
    },
  },
}
