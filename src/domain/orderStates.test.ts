import { describe, expect, it } from 'vitest'
import orderJson from '../data/order.json'
import { DEFAULT_STATE_ID, ORDER_STATES, STEPS } from './orderStates'

describe('конфигурация состояний', () => {
  it.each(Object.entries(ORDER_STATES))('%s: все тексты заполнены', (_id, state) => {
    const texts = [
      state.title,
      state.now,
      state.next,
      state.buyerAction.summary,
      state.buyerAction.details,
      state.unmatchedItem.status,
      state.unmatchedItem.note,
    ]
    for (const text of texts) expect(text.trim()).not.toBe('')
  })

  it('по умолчанию открывается подбор', () => {
    expect(DEFAULT_STATE_ID).toBe('matching')
  })

  it('matching: название, шаг, оплата и статус позиции без предложения', () => {
    expect(ORDER_STATES.matching).toMatchObject({
      title: 'Подбираем товары',
      step: 'matching',
      payment: 'unpaid',
      unmatchedItem: { status: 'Подбираем' },
    })
  })

  it('matching: статус оплаты совпадает с order.json', () => {
    expect(ORDER_STATES.matching.payment).toBe(orderJson.paymentStatus)
  })

  it('шаги идут в согласованном порядке', () => {
    expect(STEPS.map((step) => step.title)).toEqual([
      'Принята',
      'Подбор',
      'Счёт',
      'Подготовка',
      'Отгрузка',
    ])
  })
})
