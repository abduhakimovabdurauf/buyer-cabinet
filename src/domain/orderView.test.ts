import { describe, expect, it } from 'vitest'
import { loadOrder } from '../api/loadOrder'
import orderJson from '../data/order.json'
import { createOrderView } from './orderView'

describe('createOrderView: matching', async () => {
  const view = createOrderView(await loadOrder(undefined), 'matching')

  it('считает подобранные позиции так же, как order.json', () => {
    expect(view.pricedCount).toBe(orderJson.processedCount)
    expect(view.totalCount).toBe(orderJson.totalCount)
    expect(view.unpricedIds).toEqual([10])
  })

  it('итог совпадает с order.json', () => {
    expect(view.totalKopecks).toBe(orderJson.totalKopecks)
  })

  it('показывает пройденный, текущий и следующие шаги', () => {
    expect(view.steps.map((step) => step.status)).toEqual([
      'done',
      'current',
      'upcoming',
      'upcoming',
      'upcoming',
    ])
  })

  it('поясняет различия только у позиций 1 и 8', () => {
    const noted = view.items.filter((item) => item.note !== null).map((item) => item.id)
    expect(noted).toEqual([1, 8])
  })
})
