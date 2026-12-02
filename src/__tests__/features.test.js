import { describe, it, expect } from 'vitest'
import { setCartItemNote, MAX_NOTE_LENGTH } from '../features.js'

const sampleCart = [
  { item: { id: '2417377-aub-1', name: 'Chicken Shawarma Wrap', price: 8.5 }, qty: 1, note: '' },
  { item: { id: '2417377-aub-2', name: 'Beef Falafel Wrap', price: 9.0 }, qty: 2, note: '' },
]

describe('Digit 7 feature: order notes per item', () => {
  it('saves a trimmed normal note onto the matching cart line only', () => {
    const updated = setCartItemNote(sampleCart, '2417377-aub-1', '  Extra garlic sauce, no pickles  ')
    expect(updated[0].note).toBe('Extra garlic sauce, no pickles')
    expect(updated[1].note).toBe('')
  })

  it('turns a spaces-only note into an empty string', () => {
    const updated = setCartItemNote(sampleCart, '2417377-aub-1', '     ')
    expect(updated[0].note).toBe('')
  })

  it('caps an overly long note at MAX_NOTE_LENGTH characters', () => {
    const longNote = 'a'.repeat(200)
    const updated = setCartItemNote(sampleCart, '2417377-aub-1', longNote)
    expect(updated[0].note).toHaveLength(MAX_NOTE_LENGTH)
  })
})