/** Стоит на месте цены, чтобы отсутствие предложения не выглядело как ноль или ошибка. */
export function UnmatchedStatus({ text }: { text: string }) {
  return (
    <span className="inline-flex items-center justify-center rounded-lg px-2 py-0.5 text-xs font-bold bg-yellow-200 text-yellow-800">
      {text}
    </span>
  )
}
