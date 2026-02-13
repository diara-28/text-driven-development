import { describe, test, expect } from 'vitest'
import { findMax } from './findMax'

describe('findMax', () => {
  test('finds max in array', () => {
    expect(findMax([1, 5, 3, 9, 2])).toBe(9)
  })

  test('finds max in negative array', () => {
    expect(findMax([-10, -5, -20])).toBe(-5)
  })
})
