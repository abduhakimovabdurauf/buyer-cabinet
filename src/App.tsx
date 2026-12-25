import { ItemList } from './components/ItemList'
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
    <main className="max-w-4xl mx-auto px-4 py-8 flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <p className="text-gray-500">Заявка №{order.number}</p>
        <h1 className="text-4xl font-bold text-balance break-words">{view.state.title}</h1>
      </header>
      <ProgressSteps view={view} />
      <SummaryPanel view={view} invoice={order.invoice} />
      <ItemList view={view} />
      <PayerDetails payer={order.payer} />
    </main>
  )
}
