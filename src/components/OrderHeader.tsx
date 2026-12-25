import type { OrderStateConfig } from '../domain/orderStates'

interface Props {
  orderNumber: string
  state: OrderStateConfig
}

export function OrderHeader({ orderNumber, state }: Props) {
  return (
    <header className="grid gap-6 p-5 sm:p-8 lg:grid-cols-[3fr_2fr] lg:gap-12">
      <div>
        <h1 className="font-medium text-muted">Заявка №{orderNumber}</h1>
        <p className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">{state.title}</p>
        <p className="mt-4 max-w-prose leading-relaxed">{state.now}</p>
        <p className="mt-3 max-w-prose leading-relaxed text-muted">
          <span className="font-medium text-ink">Что дальше: </span>
          {state.next}
        </p>
      </div>

      <section aria-labelledby="action-title" className="self-start border-l-4 border-accent pl-5">
        <h2 id="action-title" className="text-sm font-medium text-muted">
          Что нужно от вас
        </h2>
        <p className="mt-1 text-xl font-semibold">{state.buyerAction.summary}</p>
        <p className="mt-1 leading-relaxed">{state.buyerAction.details}</p>
      </section>
    </header>
  )
}
