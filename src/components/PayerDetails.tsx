import type { Payer } from '../domain/types'

export function PayerDetails({ payer }: { payer: Payer }) {
  const rows = [
    { label: 'Организация', value: payer.name, className: 'flex flex-col min-w-0 col-span-2' },
    { label: 'ИНН', value: payer.inn, className: 'flex flex-col min-w-0' },
    { label: 'КПП', value: payer.kpp, className: 'flex flex-col min-w-0' },
    { label: 'Адрес', value: payer.address, className: 'flex flex-col min-w-0 col-span-2' },
    { label: 'Эл. почта', value: payer.email, className: 'flex flex-col min-w-0 col-span-2' },
  ]

  return (
    <section aria-labelledby="payer-title" className="flex flex-col gap-4">
      <h2 id="payer-title" className="text-2xl font-bold">
        Плательщик
      </h2>
      <div className="border border-gray-200 rounded-2xl p-4 flex flex-col gap-4">
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {rows.map(({ label, value, className }) => (
            <div key={label} className={className}>
              <dt className="text-gray-500">{label}</dt>
              <dd className="wrap-anywhere">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="text-gray-500">{payer.note}</p>
      </div>
    </section>
  )
}
