import type { OrderView } from '../domain/orderView'
import { formatQuantity, formatRubles } from '../lib/format'
import { OfferDetails } from './OfferDetails'
import { UnmatchedStatus } from './UnmatchedStatus'

const HEAD = 'px-3 py-3 font-medium'
const CELL = 'px-3 py-4'
const NUMBER = 'text-right whitespace-nowrap tabular-nums'

export function ItemsTable({ view, className }: { view: OrderView; className: string }) {
  return (
    <div className={`rounded-lg border border-line bg-surface ${className}`}>
      <table className="w-full text-left">
        <caption className="sr-only">Запрошенные товары и наши предложения</caption>
        <thead className="border-b border-line text-sm text-muted">
          <tr>
            <th scope="col" className={`${HEAD} pl-5`}>№</th>
            <th scope="col" className={`${HEAD} w-1/4`}>Вы запросили</th>
            <th scope="col" className={`${HEAD} w-1/3`}>Мы предлагаем</th>
            <th scope="col" className={`${HEAD} text-right`}>Кол-во</th>
            <th scope="col" className={`${HEAD} text-right`}>Цена</th>
            <th scope="col" className={`${HEAD} text-right`}>Сумма</th>
            <th scope="col" className={`${HEAD} pr-5`}>Срок отгрузки</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line align-top">
          {view.items.map((item) => (
            <tr key={item.id} className={item.offer ? undefined : 'bg-accent-soft'}>
              <td className={`${CELL} pl-5 text-muted tabular-nums`}>{item.id}</td>
              <th scope="row" className={`${CELL} font-normal`}>{item.clientName}</th>
              {item.offer ? (
                <>
                  <td className={CELL}>
                    <OfferDetails offer={item.offer} note={item.note} />
                  </td>
                  <td className={`${CELL} ${NUMBER}`}>{formatQuantity(item.quantity, item.unit)}</td>
                  <td className={`${CELL} ${NUMBER}`}>{formatRubles(item.offer.unitPriceKopecks)}</td>
                  <td className={`${CELL} ${NUMBER} font-semibold`}>
                    {formatRubles(item.offer.lineTotalKopecks)}
                  </td>
                  <td className={`${CELL} pr-5 text-sm`}>{item.offer.shippingEta ?? 'Уточняем'}</td>
                </>
              ) : (
                <>
                  <td className={CELL}>{view.state.unmatchedItem.note}</td>
                  <td className={`${CELL} ${NUMBER}`}>{formatQuantity(item.quantity, item.unit)}</td>
                  <td colSpan={3} className={`${CELL} pr-5 pl-8`}>
                    <UnmatchedStatus text={view.state.unmatchedItem.status} />
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
        <tfoot className="border-t-2 border-line">
          <tr>
            <th scope="row" colSpan={5} className={`${CELL} pl-5 text-right font-medium`}>
              Итого по {view.pricedCount} оценённым позициям
            </th>
            <td className={`${CELL} ${NUMBER} font-semibold`}>{formatRubles(view.totalKopecks)}</td>
            <td />
          </tr>
        </tfoot>
      </table>
    </div>
  )
}
