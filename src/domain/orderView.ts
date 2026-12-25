import { ITEM_NOTES } from '../data/itemNotes'
import { sumOffersKopecks } from './order'
import { ORDER_STATES, STEPS } from './orderStates'
import type { OrderStateConfig, OrderStateId, StepId } from './orderStates'
import type { Order, OrderItem } from './types'

export type StepStatus = 'done' | 'current' | 'upcoming'

export interface StepView {
  id: StepId
  title: string
  /** Что происходит на этапе, словами для покупателя. */
  description: string
  status: StepStatus
}

export interface ItemView extends OrderItem {
  /** Чем предложение отличается от заявки. */
  note: string | null
}

export interface OrderView {
  state: OrderStateConfig
  steps: StepView[]
  items: ItemView[]
  pricedCount: number
  totalCount: number
  totalKopecks: number
  /** Номера позиций, у которых ещё нет цены. */
  unpricedIds: number[]
}

function toSteps(currentStep: StepId): StepView[] {
  const currentIndex = STEPS.findIndex((step) => step.id === currentStep)

  return STEPS.map((step, index) => ({
    ...step,
    status: index < currentIndex ? 'done' : index === currentIndex ? 'current' : 'upcoming',
  }))
}

/** Соединяет данные заказа и состояние заявки в то, что видит покупатель. */
export function createOrderView(order: Order, stateId: OrderStateId): OrderView {
  const state = ORDER_STATES[stateId]
  const unpricedIds = order.items.filter((item) => item.offer === null).map((item) => item.id)

  return {
    state,
    steps: toSteps(state.step),
    items: order.items.map((item) => ({ ...item, note: ITEM_NOTES[item.id] ?? null })),
    pricedCount: order.items.length - unpricedIds.length,
    totalCount: order.items.length,
    totalKopecks: sumOffersKopecks(order.items),
    unpricedIds,
  }
}
