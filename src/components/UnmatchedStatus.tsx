/** Стоит на месте цены, чтобы отсутствие предложения не выглядело как ноль или ошибка. */
export function UnmatchedStatus({ text }: { text: string }) {
  return (
    <span className="inline-block rounded border border-accent bg-surface px-2.5 py-1 text-sm font-medium text-accent-strong">
      {text}
    </span>
  )
}
