import { Download } from 'lucide-react'
import { PAYMENT_LABELS } from '../domain/orderStates'
import type { OrderView } from '../domain/orderView'
import type { Invoice } from '../domain/types'
import { formatRubles } from '../lib/format'
import { invoiceFileName, invoiceHref } from '../lib/invoice'

interface Props {
  view: OrderView
  invoice: Invoice
}

export function SummaryPanel({ view, invoice }: Props) {
  const { buyerAction, payment } = view.state

  return (
    <section aria-label="Что нужно от вас и сумма" className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div className="rounded-2xl p-4 bg-blue-100 text-blue-900 flex flex-col gap-4">
        <h2>Что нужно от вас</h2>
        <p className="text-2xl font-bold">{buyerAction.summary}</p>
        <p>{buyerAction.details}</p>
      </div>

      <div className="rounded-2xl p-4 border border-gray-200 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-gray-500">
            Сумма по {view.pricedCount} оценённым позициям
          </h2>
          <span className="inline-flex items-center justify-center rounded-lg px-2 py-0.5 text-xs font-bold bg-gray-100">
            {PAYMENT_LABELS[payment]}
          </span>
        </div>
        <p className="text-2xl font-bold tabular-nums">{formatRubles(view.totalKopecks)}</p>
        {view.unpricedIds.length > 0 && (
          <p>
            Сумма ещё изменится: в неё не входит позиция {view.unpricedIds.join(', ')}. Когда подберём
            товар, добавим его стоимость.
          </p>
        )}
        <a
          href={invoiceHref(invoice, import.meta.env.BASE_URL)}
          download={invoiceFileName(invoice)}
          className="inline-flex items-center justify-center text-center gap-2 rounded-xl pl-2 pr-3 py-2 bg-primary text-white w-full lg:w-fit"
        >
          <Download aria-hidden="true" className="size-6" />
          Скачать счёт (PDF)
        </a>
        <p className="text-gray-500">Счёт предварительный. {invoice.note}</p>
      </div>
    </section>
  )
}
