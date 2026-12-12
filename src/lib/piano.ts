// Each white key spans two columns. Sharps sit across the shared edge.
const KEY_COLUMNS = [1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13]
const SHORTCUTS = 'ZSXDCVGBHNJMQ2W3ER5T6Y7U'

export function pianoKeys(start: number) {
  return Array.from(SHORTCUTS, (shortcut, index) => ({
    midi: start + index,
    shortcut,
    column: KEY_COLUMNS[index % 12],
    octave: Math.floor(index / 12),
  }))
}

export function shortcutMidi(key: string, start: number, focused: number) {
  if (key === 'Enter' || key === ' ') return focused
  if (key.length !== 1) return null
  const offset = SHORTCUTS.indexOf(key.toUpperCase())
  return offset < 0 ? null : start + offset
}
