import type { Payer } from '../domain/types'

export function PayerDetails({ payer }: { payer: Payer }) {
  const rows = [
    ['Организация', payer.name],
    ['ИНН', payer.inn],
    ['КПП', payer.kpp],
    ['Адрес', payer.address],
    ['Эл. почта', payer.email],
  ] as const

  return (
    <section aria-labelledby="payer-title" className="mt-10 border-t border-line pt-6">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <h2 id="payer-title" className="text-xl font-semibold">
          Плательщик
        </h2>
        <span className="rounded border border-muted px-2 py-0.5 text-sm text-muted">учебные данные</span>
      </div>
      <dl className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="break-words">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-sm text-muted">{payer.note}</p>
    </section>
  )
}
