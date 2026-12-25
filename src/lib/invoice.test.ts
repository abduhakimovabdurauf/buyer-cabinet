import { describe, expect, it } from 'vitest'
import orderJson from '../data/order.json'
import { invoiceFileName, invoiceHref } from './invoice'

describe('ссылка на счёт', () => {
  it.each([
    ['/', '/materials/invoice-demo.pdf'],
    ['/cabinet/', '/cabinet/materials/invoice-demo.pdf'],
    ['/cabinet', '/cabinet/materials/invoice-demo.pdf'],
    ['./', './materials/invoice-demo.pdf'],
  ])('базовый путь %s', (baseUrl, expected) => {
    expect(invoiceHref(orderJson.invoice, baseUrl)).toBe(expected)
  })

  it('полный адрес из API не меняется', () => {
    const url = 'https://api.example.com/invoice.pdf'
    expect(invoiceHref({ ...orderJson.invoice, url }, '/cabinet/')).toBe(url)
  })

  it('имя файла содержит номер счёта', () => {
    expect(invoiceFileName(orderJson.invoice)).toBe('schet-DEMO-853933.pdf')
  })
})
