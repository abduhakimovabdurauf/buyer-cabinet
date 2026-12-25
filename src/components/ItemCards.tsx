import type { ItemView, OrderView } from '../domain/orderView'
import { formatQuantity, formatRubles } from '../lib/format'
import { OfferDetails } from './OfferDetails'
import { UnmatchedStatus } from './UnmatchedStatus'

const LABEL = 'text-sm text-muted'

export function ItemCards({ view, className }: { view: OrderView; className: string }) {
  return (
    <div className={`rounded-lg border border-line bg-surface ${className}`}>
      <ul className="divide-y divide-line">
        {view.items.map((item) => (
          <li key={item.id} className={`p-5 ${item.offer ? '' : 'bg-accent-soft'}`}>
            <ItemCard item={item} unmatched={view.state.unmatchedItem} />
          </li>
        ))}
      </ul>
      <p className="flex flex-wrap items-baseline justify-between gap-x-4 border-t-2 border-line p-5">
        <span className="font-medium">Итого по {view.pricedCount} оценённым позициям</span>
        <span className="text-lg font-semibold tabular-nums">{formatRubles(view.totalKopecks)}</span>
      </p>
    </div>
  )
}

interface CardProps {
  item: ItemView
  unmatched: OrderView['state']['unmatchedItem']
}

function ItemCard({ item, unmatched }: CardProps) {
  const { offer } = item

  return (
    <article aria-label={`Позиция ${item.id}`}>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8">
        <div>
          <p className={LABEL}>{item.id}. Вы запросили</p>
          <p className="mt-1">{item.clientName}</p>
        </div>
        <div>
          <p className={LABEL}>Мы предлагаем</p>
          <div className="mt-1">
            {offer ? <OfferDetails offer={offer} note={item.note} /> : <p>{unmatched.note}</p>}
          </div>
        </div>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 md:grid-cols-4">
        <div>
          <dt className={LABEL}>Количество</dt>
          <dd className="tabular-nums">{formatQuantity(item.quantity, item.unit)}</dd>
        </div>
        {offer ? (
          <>
            <div>
              <dt className={LABEL}>Цена</dt>
              <dd className="tabular-nums">{formatRubles(offer.unitPriceKopecks)}</dd>
            </div>
            <div>
              <dt className={LABEL}>Сумма</dt>
              <dd className="font-semibold tabular-nums">{formatRubles(offer.lineTotalKopecks)}</dd>
            </div>
            <div>
              <dt className={LABEL}>Срок отгрузки</dt>
              <dd>{offer.shippingEta ?? 'Уточняем'}</dd>
            </div>
          </>
        ) : (
          <div>
            <dt className={LABEL}>Цена</dt>
            <dd className="mt-1">
              <UnmatchedStatus text={unmatched.status} />
            </dd>
          </div>
        )}
      </dl>
    </article>
  )
}
