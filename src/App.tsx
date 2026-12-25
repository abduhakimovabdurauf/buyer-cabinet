import { useEffect } from 'react'
import { useOrder } from './api/useOrder'
import { ItemList } from './components/ItemList'
import { PayerDetails } from './components/PayerDetails'
import { ProgressSteps } from './components/ProgressSteps'
import { SummaryPanel } from './components/SummaryPanel'
import { createOrderView } from './domain/orderView'
import type { Order } from './domain/types'
import { readOrderStateId } from './lib/orderStateUrl'

export function App() {
  const { request, retry } = useOrder()

  return (
    <main className="max-w-4xl mx-auto px-4 py-8 flex flex-col gap-8">
      {request.status === 'loading' && <p role="status">Загружаем заявку…</p>}
      {request.status === 'error' && <LoadError onRetry={retry} />}
      {request.status === 'ready' && <OrderPage order={request.order} />}
    </main>
  )
}

function OrderPage({ order }: { order: Order }) {
  const view = createOrderView(order, readOrderStateId(window.location.search))

  useEffect(() => {
    document.title = `Заявка №${order.number} — кабинет покупателя`
  }, [order.number])

  return (
    <>
      <header className="flex flex-col gap-2">
        <p className="text-gray-500">Заявка №{order.number}</p>
        <h1 className="text-4xl font-bold text-balance break-words">{view.state.title}</h1>
      </header>
      <ProgressSteps view={view} />
      <SummaryPanel view={view} invoice={order.invoice} />
      <ItemList view={view} />
      <PayerDetails payer={order.payer} />
    </>
  )
}

function LoadError({ onRetry }: { onRetry: () => void }) {
  return (
    <div role="alert" className="flex flex-col items-start gap-4">
      <h1 className="text-2xl font-bold">Не удалось загрузить заявку</h1>
      <p>Проверьте интернет и попробуйте ещё раз.</p>
      <button
        type="button"
        onClick={onRetry}
        className="rounded-xl px-3 py-2 bg-primary text-white cursor-pointer"
      >
        Повторить
      </button>
    </div>
  )
}
