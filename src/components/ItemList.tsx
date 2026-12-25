import { useState } from 'react'
import type { OrderView } from '../domain/orderView'
import type { OrderItem } from '../domain/types'
import { formatQuantity, formatRubles } from '../lib/format'
import { UnmatchedStatus } from './UnmatchedStatus'

type Filter = 'all' | 'found' | 'searching'

const MATCHES: Record<Filter, (item: OrderItem) => boolean> = {
  all: () => true,
  found: (item) => item.offer !== null,
  searching: (item) => item.offer === null,
}

export function ItemList({ view }: { view: OrderView }) {
  const [filter, setFilter] = useState<Filter>('all')
  const filters = [
    { id: 'all', label: 'Все', count: view.totalCount },
    { id: 'found', label: 'Найдены', count: view.pricedCount },
    { id: 'searching', label: 'Ищем', count: view.unpricedIds.length },
  ] as const

  return (
    <section aria-labelledby="items-title" className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 id="items-title" className="text-2xl font-bold">
          Ваши товары
        </h2>
        <div role="group" aria-label="Показать товары" className="flex gap-1 rounded-xl bg-gray-100 p-1">
          {filters.map(({ id, label, count }) => (
            <button
              key={id}
              type="button"
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
              className={
                filter === id
                  ? 'rounded-lg px-3 py-1 cursor-pointer bg-white font-bold'
                  : 'rounded-lg px-3 py-1 cursor-pointer text-gray-600'
              }
            >
              {label} {count}
            </button>
          ))}
        </div>
      </div>
      <ul className="border border-gray-200 rounded-2xl divide-y divide-gray-200">
        {view.items.filter(MATCHES[filter]).map((item) => (
          <li key={item.id}>
            <ItemRow item={item} unmatched={view.state.unmatchedItem} />
          </li>
        ))}
      </ul>
    </section>
  )
}

interface RowProps {
  item: OrderItem
  unmatched: OrderView['state']['unmatchedItem']
}

/** Всё о товаре видно сразу, без нажатий. */
function ItemRow({ item, unmatched }: RowProps) {
  const { offer } = item
  const quantity = formatQuantity(item.quantity, item.unit)

  return (
    <article aria-label={`Позиция ${item.id}`} className="p-4 flex flex-col gap-2">
      <div className="flex items-start justify-between gap-4">
        <h3 className="flex-1 min-w-0 font-bold break-words">
          {item.id}. {item.clientName}
        </h3>
        <div className="shrink-0 font-bold tabular-nums">
          {offer ? formatRubles(offer.lineTotalKopecks) : <UnmatchedStatus text={unmatched.status} />}
        </div>
      </div>
      {offer ? (
        <>
          <p className="break-words">
            <span className="text-gray-500">Предлагаем: </span>
            {offer.name} <span className="text-gray-500 whitespace-nowrap">(артикул {offer.sku})</span>
          </p>
          <div className="flex flex-col lg:flex-row lg:flex-wrap lg:gap-x-8">
            <p className="tabular-nums">
              <span className="text-gray-500">Цена: </span>
              <span className="whitespace-nowrap">
                {quantity} × {formatRubles(offer.unitPriceKopecks)}
              </span>
            </p>
            <p>
              <span className="text-gray-500">Отгрузка: </span>
              {offer.shippingEta ?? 'срок уточняем'}
            </p>
          </div>
          {item.note && (
            <p className="rounded-xl px-4 py-3 bg-yellow-200 text-yellow-800">
              <span className="font-bold">Обратите внимание: </span>
              {item.note}
            </p>
          )}
        </>
      ) : (
        <>
          <p>{unmatched.note}</p>
          <p>
            <span className="text-gray-500">Количество: </span>
            {quantity}
          </p>
        </>
      )}
    </article>
  )
}
