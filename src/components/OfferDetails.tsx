import type { Offer } from '../domain/types'

/** Предложенный товар: общий для таблицы и карточек. */
export function OfferDetails({ offer, note }: { offer: Offer; note: string | null }) {
  return (
    <>
      <p className="font-medium">{offer.name}</p>
      <p className="mt-1 text-sm text-muted">Артикул {offer.sku}</p>
      {note && (
        <p className="mt-2 border-l-2 border-accent pl-3 text-sm">
          <span className="font-medium">Отличие: </span>
          {note}
        </p>
      )}
    </>
  )
}
