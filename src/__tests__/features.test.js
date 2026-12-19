
import { describe, it, expect } from 'vitest'
import { updateRecentVendors } from '../features.js'

describe('updateRecentVendors', () => {
  it('puts the newest vendor first', () => {
    const existing = [
      { id: '1', name: 'Cafe A' },
      { id: '2', name: 'Cafe B' },
    ]

    const result = updateRecentVendors(existing, {
      id: '3',
      name: 'Cafe C',
    })

    expect(result.map((vendor) => vendor.id)).toEqual([
      '3', '1', '2',
    ])
  })

  it('removes duplicate vendors', () => {
    const existing = [
      { id: '1', name: 'Cafe A' },
      { id: '2', name: 'Cafe B' },
    ]

    const result = updateRecentVendors(existing, {
      id: '1',
      name: 'Cafe A',
    })

    expect(result.map((vendor) => vendor.id)).toEqual([
      '1', '2',
    ])
  })

  it('keeps a maximum of five vendors', () => {
    const existing = [
      { id: '1', name: 'Cafe A' },
      { id: '2', name: 'Cafe B' },
      { id: '3', name: 'Cafe C' },
      { id: '4', name: 'Cafe D' },
      { id: '5', name: 'Cafe E' },
    ]

    const result = updateRecentVendors(existing, {
      id: '6',
      name: 'Cafe F',
    })

    expect(result).toHaveLength(5)
    expect(result[0].id).toBe('6')
    expect(result[4].id).toBe('4')
  })
})
