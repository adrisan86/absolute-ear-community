import { describe, expect, it } from 'vitest'
import { midiToNote } from './music'
import { pianoKeys, shortcutMidi } from './piano'

describe('virtual piano', () => {
  it('places seven white keys and five sharps in each octave', () => {
    const keys = pianoKeys(48)
    for (const index of [0, 1]) {
      const octave = keys.filter((key) => key.octave === index)
      const sharps = octave.filter(({ midi }) => midiToNote(midi).noteName.includes('#'))
      expect(sharps.map(({ column }) => column)).toEqual([2, 4, 8, 10, 12])
      expect(octave.filter(({ column }) => column % 2).map(({ column }) => column))
        .toEqual([1, 3, 5, 7, 9, 11, 13])
    }
  })

  it('maps all 24 displayed shortcuts to their notes in each range', () => {
    for (const start of [36, 48, 60]) {
      const keys = pianoKeys(start)
      expect(keys).toHaveLength(24)
      for (const { midi, shortcut } of keys) {
        expect(shortcutMidi(shortcut.toLowerCase(), start, 0)).toBe(midi)
      }
    }
  })

  it('plays a major triad in either octave', () => {
    expect([...'zcb'].map((key) => shortcutMidi(key, 48, 0))).toEqual([48, 52, 55])
    expect([...'QET'].map((key) => shortcutMidi(key, 48, 0))).toEqual([60, 64, 67])
  })

  it('uses the focused key for activation and ignores navigation', () => {
    expect(shortcutMidi('Enter', 48, 57)).toBe(57)
    expect(shortcutMidi(' ', 48, 57)).toBe(57)
    expect(shortcutMidi('Tab', 48, 57)).toBeNull()
    expect(shortcutMidi('ArrowRight', 48, 57)).toBeNull()
  })
})
