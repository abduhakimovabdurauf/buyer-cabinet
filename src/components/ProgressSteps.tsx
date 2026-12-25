import type { StepStatus, StepView } from '../domain/orderView'

const STATUS_LABELS: Record<StepStatus, string> = {
  done: 'Пройден',
  current: 'Сейчас',
  upcoming: 'Впереди',
}

/** Статус шага виден по значку и подписи, а не только по цвету. */
const MARKER_STYLES: Record<StepStatus, string> = {
  done: 'border-accent bg-surface text-accent',
  current: 'border-accent bg-accent text-white',
  upcoming: 'border-dashed border-muted bg-surface text-muted',
}

export function ProgressSteps({ steps }: { steps: StepView[] }) {
  return (
    <nav aria-label="Этапы заявки" className="border-t border-line px-5 py-5 sm:px-8">
      <ol className="grid gap-3 sm:grid-cols-5">
        {steps.map((step, index) => (
          <li
            key={step.id}
            aria-current={step.status === 'current' ? 'step' : undefined}
            className="flex items-center gap-3 sm:flex-col sm:items-start sm:gap-2 lg:flex-row lg:items-center lg:gap-3"
          >
            <span
              aria-hidden="true"
              className={`grid size-8 shrink-0 place-items-center rounded-full border-2 text-sm font-semibold ${MARKER_STYLES[step.status]}`}
            >
              {step.status === 'done' ? <CheckIcon /> : index + 1}
            </span>
            <span className="flex flex-1 items-baseline justify-between gap-2 sm:block">
              <span className={`block ${step.status === 'current' ? 'font-semibold' : 'font-medium'}`}>
                {step.title}
              </span>
              <span className="block text-sm text-muted">{STATUS_LABELS[step.status]}</span>
            </span>
          </li>
        ))}
      </ol>
    </nav>
  )
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="m3 8.5 3.5 3.5L13 4.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
