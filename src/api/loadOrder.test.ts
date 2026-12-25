import { afterEach, describe, expect, it, vi } from 'vitest'
import orderJson from '../data/order.json'
import { loadOrder } from './loadOrder'

const URL = 'https://api.example.com/order'

function stubFetch(response: Response) {
  const fetchMock = vi.fn(() => Promise.resolve(response))
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

afterEach(() => vi.unstubAllGlobals())

describe('loadOrder', () => {
  it('без адреса берёт локальные данные и не обращается к сети', async () => {
    const fetchMock = stubFetch(Response.json({}))
    const order = await loadOrder(undefined)
    expect(order.number).toBe(orderJson.number)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('с адресом берёт заявку и пояснения из API, а не из локальных данных', async () => {
    const items = orderJson.items.map((item) => (item.id === 2 ? { ...item, note: 'из API' } : item))
    const fetchMock = stubFetch(Response.json({ ...orderJson, number: '1', items }))
    const order = await loadOrder(URL)
    expect(fetchMock).toHaveBeenCalledWith(URL, expect.anything())
    expect(order.number).toBe('1')
    expect(order.items.filter((item) => item.note !== null).map((item) => item.id)).toEqual([2])
  })

  it('сообщает об ошибке сервера', async () => {
    stubFetch(new Response(null, { status: 500 }))
    await expect(loadOrder(URL)).rejects.toThrow('500')
  })

  it('отклоняет ответ, который не похож на заявку', async () => {
    stubFetch(Response.json({ message: 'ok' }))
    await expect(loadOrder(URL)).rejects.toThrow('не похож на заявку')
  })
})
