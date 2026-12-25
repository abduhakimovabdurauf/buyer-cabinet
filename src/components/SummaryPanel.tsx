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
  return (
    <section
      aria-label="Сумма, оплата и счёт"
      className="grid gap-6 border-t border-line p-5 sm:p-8 md:grid-cols-2 lg:grid-cols-[2fr_1fr_2fr] lg:gap-10"
    >
      <div>
        <h2 className="text-sm font-medium text-muted">
          Сумма по {view.pricedCount} оценённым позициям
        </h2>
        <p className="mt-1 text-3xl font-semibold tabular-nums">{formatRubles(view.totalKopecks)}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Сумма ещё изменится: в неё не входит позиция {view.unpricedIds.join(', ')}. Когда подберём
          товар, добавим его стоимость.
        </p>
      </div>

      <div>
        <h2 className="text-sm font-medium text-muted">Оплата</h2>
        <p className="mt-1 text-xl font-semibold">{PAYMENT_LABELS[view.state.payment]}</p>
      </div>

      <div className="md:col-span-2 lg:col-span-1">
        <h2 className="text-sm font-medium text-muted">
          Предварительный счёт на {view.pricedCount} позиций
        </h2>
        <a
          href={invoiceHref(invoice, import.meta.env.BASE_URL)}
          download={invoiceFileName(invoice)}
          className="mt-2 inline-flex min-h-11 items-center rounded-md border-2 border-accent px-5 font-medium text-accent hover:bg-accent-soft active:bg-accent-soft"
        >
          Скачать счёт (PDF)
        </a>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Не спешите оплачивать: состав и сумма могут измениться. {invoice.note}
        </p>
      </div>
    </section>
  )
}
