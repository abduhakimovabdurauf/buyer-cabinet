import { Check, ClipboardList, FileText, Package, Search, Truck } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useState } from 'react'
import type { StepId } from '../domain/orderStates'
import type { OrderView, StepStatus, StepView } from '../domain/orderView'

const ICONS: Record<StepId, LucideIcon> = {
  accepted: ClipboardList,
  matching: Search,
  invoice: FileText,
  preparing: Package,
  shipped: Truck,
}

const STYLES: Record<StepStatus, { label: string; marker: string; line: string; badge: string }> = {
  done: {
    label: 'Готово',
    marker: 'bg-green-600 text-white',
    line: 'bg-green-600',
    badge: 'bg-green-200 text-green-800',
  },
  current: {
    label: 'Сейчас',
    marker: 'bg-primary text-white',
    line: 'bg-gray-200',
    badge: 'bg-primary text-white',
  },
  upcoming: {
    label: 'Впереди',
    marker: 'bg-gray-200 text-gray-500',
    line: 'bg-gray-200',
    badge: 'bg-white',
  },
}

/** Путь заявки: на этап можно нажать и узнать, что на нём происходит. */
export function ProgressSteps({ view }: { view: OrderView }) {
  const { steps } = view
  const currentId = steps.find((step) => step.status === 'current')?.id
  const [selectedId, setSelectedId] = useState(currentId)
  const selected = steps.find((step) => step.id === selectedId) ?? steps[0]

  return (
    <section aria-label="Путь заявки" className="flex flex-col gap-4">
      <p className="text-gray-500">Нажмите на этап, чтобы узнать подробности</p>
      <ol className="grid grid-cols-5">
        {steps.map((step, index) => (
          <StepButton
            key={step.id}
            step={step}
            isLast={index === steps.length - 1}
            isSelected={step === selected}
            onSelect={() => setSelectedId(step.id)}
          />
        ))}
      </ol>
      {selected && <StepPanel step={selected} view={view} />}
    </section>
  )
}

interface StepButtonProps {
  step: StepView
  isLast: boolean
  isSelected: boolean
  onSelect: () => void
}

function StepButton({ step, isLast, isSelected, onSelect }: StepButtonProps) {
  const { label, marker, line } = STYLES[step.status]
  const Icon = step.status === 'done' ? Check : ICONS[step.id]

  return (
    <li aria-current={step.status === 'current' ? 'step' : undefined} className="relative">
      {!isLast && (
        <span
          aria-hidden="true"
          className={`absolute left-1/2 top-6 h-1 w-full -translate-y-1/2 ${line}`}
        />
      )}
      <button
        type="button"
        aria-pressed={isSelected}
        aria-controls="step-panel"
        onClick={onSelect}
        className="relative w-full flex flex-col items-center gap-2 rounded-xl cursor-pointer"
      >
        <span
          className={`inline-flex items-center justify-center rounded-full size-12 ring-offset-2 ${marker} ${isSelected ? 'ring-2 ring-primary' : ''}`}
        >
          <Icon aria-hidden="true" className="size-6" />
        </span>
        {/* На телефоне пять подписей не помещаются: название выбранного этапа видно в панели. */}
        <span className={`max-lg:sr-only ${isSelected ? 'font-bold' : ''}`}>{step.title}</span>
        <span className="sr-only">{label}</span>
      </button>
    </li>
  )
}

function StepPanel({ step, view }: { step: StepView; view: OrderView }) {
  const { label, badge } = STYLES[step.status]
  const isCurrent = step.status === 'current'

  return (
    <div
      id="step-panel"
      aria-live="polite"
      className="rounded-2xl p-4 bg-gray-100 flex flex-col gap-4 lg:min-h-45"
    >
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="text-xl font-bold">{step.title}</h2>
        <span
          className={`inline-flex items-center justify-center rounded-lg px-2 py-0.5 text-xs font-bold ${badge}`}
        >
          {label}
        </span>
      </div>
      <p>{isCurrent ? view.state.now : step.description}</p>
      {isCurrent && step.id === 'matching' && (
        <MatchedItems matched={view.pricedCount} total={view.totalCount} />
      )}
      {isCurrent && (
        <p>
          <span className="font-bold">Дальше: </span>
          {view.state.next}
        </p>
      )}
    </div>
  )
}

/** Одно деление на один товар, поэтому шкала показывает настоящий ход подбора. */
function MatchedItems({ matched, total }: { matched: number; total: number }) {
  return (
    <div className="flex flex-col-reverse gap-2 lg:flex-row lg:items-center lg:gap-4">
      <div aria-hidden="true" className="flex gap-1 lg:flex-1">
        {Array.from({ length: total }, (_, index) => (
          <span
            key={index}
            className={index < matched ? 'h-2 flex-1 rounded-lg bg-green-600' : 'h-2 flex-1 rounded-lg bg-yellow-400'}
          />
        ))}
      </div>
      <p className="font-bold">
        Найдено {matched} из {total}
      </p>
    </div>
  )
}
