import { describe, expect, it } from 'vitest'
import { ORDER_STATES } from '../domain/orderStates'
import { readOrderStateId } from './orderStateUrl'

describe('readOrderStateId', () => {
  it.each(Object.keys(ORDER_STATES))('читает известное состояние %s', (id) => {
    expect(readOrderStateId(`?state=${id}`)).toBe(id)
  })

  it('находит state среди других параметров', () => {
    expect(readOrderStateId('?utm_source=mail&state=matching')).toBe('matching')
  })

  it.each([
    ['параметров нет', ''],
    ['state отсутствует', '?utm_source=mail'],
    ['значение пустое', '?state='],
    ['значение неизвестно', '?state=unknown'],
    ['другой регистр', '?state=MATCHING'],
    ['имя из прототипа объекта', '?state=toString'],
    ['__proto__', '?state=__proto__'],
    ['битая кодировка', '?state=%E0%A4%A'],
  ])('%s: открывает matching', (_case, search) => {
    expect(readOrderStateId(search)).toBe('matching')
  })
})
