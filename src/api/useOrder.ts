import { useEffect, useState } from 'react'
import type { Order } from '../domain/types'
import { loadOrder } from './loadOrder'

export type OrderRequest =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ready'; order: Order }

export function useOrder(): { request: OrderRequest; retry: () => void } {
  const [request, setRequest] = useState<OrderRequest>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    loadOrder(import.meta.env.VITE_ORDER_URL, controller.signal).then(
      (order) => {
        if (!controller.signal.aborted) setRequest({ status: 'ready', order })
      },
      (error: unknown) => {
        if (controller.signal.aborted) return
        console.error('Не удалось загрузить заявку', error)
        setRequest({ status: 'error' })
      },
    )

    return () => controller.abort()
  }, [attempt])

  function retry() {
    setRequest({ status: 'loading' })
    setAttempt((value) => value + 1)
  }

  return { request, retry }
}
