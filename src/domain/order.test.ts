import { describe, expect, it } from 'vitest'
import orderJson from '../data/order.json'
import { sumOffersKopecks, toOrder } from './order'

const order = toOrder(orderJson)

describe('суммы заказа', () => {
  it('итог по оценённым позициям равен totalKopecks из order.json', () => {
    expect(sumOffersKopecks(order.items)).toBe(orderJson.totalKopecks)
    expect(orderJson.totalKopecks).toBe(13_178_600)
  })

  it.each(orderJson.items.filter((item) => item.unitPriceKopecks !== null))(
    'позиция $id: количество × цена = сумма строки',
    ({ quantity, unitPriceKopecks, lineTotalKopecks }) => {
      expect(quantity * Number(unitPriceKopecks)).toBe(lineTotalKopecks)
    },
  )

  it('все денежные значения — целые копейки', () => {
    for (const { offer } of order.items) {
      if (!offer) continue
      expect(Number.isInteger(offer.unitPriceKopecks)).toBe(true)
      expect(Number.isInteger(offer.lineTotalKopecks)).toBe(true)
    }
  })
})

describe('позиция 10 без предложения', () => {
  const pending = order.items.find((item) => item.id === 10)

  it('не имеет предложения, а не имеет нулевую цену', () => {
    expect(pending?.offer).toBeNull()
  })

  it('не влияет на итог', () => {
    const withoutPending = order.items.filter((item) => item.id !== 10)
    expect(sumOffersKopecks(withoutPending)).toBe(sumOffersKopecks(order.items))
  })

  it('увеличит итог, если у неё появится цена', () => {
    // Условная цена нужна только для проверки формулы и нигде не показывается.
    const items = order.items.map((item) =>
      item.id === 10
        ? {
            ...item,
            offer: { name: 'тест', sku: 'тест', unitPriceKopecks: 100, lineTotalKopecks: 400, shippingEta: null },
          }
        : item,
    )
    expect(sumOffersKopecks(items)).toBe(orderJson.totalKopecks + 400)
  })
})

describe('преобразование order.json', () => {
  it('предложение есть ровно у позиций со статусом matched', () => {
    const withOffer = order.items.filter((item) => item.offer !== null).map((item) => item.id)
    const matched = orderJson.items.filter((item) => item.status === 'matched').map((item) => item.id)
    expect(withOffer).toEqual(matched)
  })
})
