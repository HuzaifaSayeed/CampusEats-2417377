export const MAX_NOTE_LENGTH = 120

export function sanitizeItemNote(rawNote) {
  return String(rawNote ?? '').trim().slice(0, MAX_NOTE_LENGTH)
}

export function setCartItemNote(cart, itemId, rawNote) {
  const note = sanitizeItemNote(rawNote)
  return cart.map((line) =>
    line.item.id === itemId ? { ...line, note } : line
  )
}