import { ItemCards } from './components/ItemCards'
import { ItemsTable } from './components/ItemsTable'
import { OrderHeader } from './components/OrderHeader'
import { PayerDetails } from './components/PayerDetails'
import { ProgressSteps } from './components/ProgressSteps'
import { SummaryPanel } from './components/SummaryPanel'
import orderJson from './data/order.json'
import { toOrder } from './domain/order'
import { createOrderView } from './domain/orderView'
import { readOrderStateId } from './lib/orderStateUrl'

const order = toOrder(orderJson)

export function App() {
  const view = createOrderView(order, readOrderStateId(window.location.search))

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <div className="rounded-lg border border-line bg-surface">
        <OrderHeader orderNumber={order.number} state={view.state} />
        <ProgressSteps steps={view.steps} />
        <SummaryPanel view={view} invoice={order.invoice} />
      </div>

      <section aria-labelledby="items-title" className="mt-10">
        <h2 id="items-title" className="text-xl font-semibold">
          Товары в заявке
        </h2>
        <p className="mt-1 text-muted">
          Подобрано {view.pricedCount} из {view.totalCount}
        </p>
        {/* Таблице нужна ширина: на узких экранах те же данные показаны карточками. */}
        <ItemsTable view={view} className="mt-4 hidden lg:block" />
        <ItemCards view={view} className="mt-4 lg:hidden" />
      </section>

      <PayerDetails payer={order.payer} />
    </main>
  )
}
