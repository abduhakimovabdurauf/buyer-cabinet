import { describe, expect, it } from 'vitest'
import { formatQuantity, formatRubles } from './format'

describe('formatRubles', () => {
  it('переводит копейки в рубли с неразрывными пробелами', () => {
    expect(formatRubles(13_178_600)).toBe('131\u00a0786\u00a0₽')
    expect(formatRubles(19_000)).toBe('190\u00a0₽')
  })

  it('не округляет копейки молча', () => {
    expect(formatRubles(203_850)).toBe('2\u00a0038,50\u00a0₽')
  })
})

describe('formatQuantity', () => {
  it('не отрывает единицу измерения от числа', () => {
    expect(formatQuantity(8, 'шт.')).toBe('8\u00a0шт.')
  })
})
