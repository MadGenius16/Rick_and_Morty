import { ukrainianNames } from '../data/ukrainianNames'
import { transliterate } from './transliterate'

export function getUkrainianName(character) {
  return ukrainianNames[character.id] ?? transliterate(character.name)
}
