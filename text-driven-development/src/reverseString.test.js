import { describe, test, expect } from 'vitest'
import { reverseString } from './reverseString'

describe('reverseString', () => {
  test('hello becomes olleh', () => {
    expect(reverseString('hello')).toBe('olleh')
  })

  test('empty string stays empty', () => {
    expect(reverseString('')).toBe('')
  })
})
