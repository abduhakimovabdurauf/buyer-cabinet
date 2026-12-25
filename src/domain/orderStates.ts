/**
 * Все состояния заявки описаны здесь. Тексты относятся к этапу, а не к конкретному
 * заказу: числа и названия товаров берутся из данных.
 */

export const STEPS = [
  { id: 'accepted', title: 'Принята', description: 'Мы получили вашу заявку и взяли её в работу.' },
  { id: 'matching', title: 'Подбор', description: 'Ищем для вас товары и цены у поставщиков.' },
  { id: 'invoice', title: 'Счёт', description: 'Вы получите окончательный счёт. На этом этапе заказ нужно оплатить.' },
  { id: 'preparing', title: 'Подготовка', description: 'После оплаты подготовим ваш заказ.' },
  { id: 'shipped', title: 'Отгрузка', description: 'Отгрузим готовый заказ.' },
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
    now: 'Ищем для вас товары у поставщиков. Готовые цены уже есть в списке ниже.',
    next: 'Пришлём окончательный счёт. Если что-то не найдём, спросим, как поступить.',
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
