// Rough Latin → Ukrainian Cyrillic transliteration, used only as a fallback
// for characters missing from the hand-written dictionary.
const MULTI_LETTER = [
  ['shch', 'щ'],
  ['sch', 'ш'],
  ['sh', 'ш'],
  ['ch', 'ч'],
  ['zh', 'ж'],
  ['kh', 'х'],
  ['ts', 'ц'],
  ['ph', 'ф'],
  ['gh', 'г'],
  ['th', 'т'],
  ['ck', 'к'],
  ['ya', 'я'],
  ['yu', 'ю'],
  ['ye', 'є'],
  ['oo', 'у'],
  ['ee', 'і'],
]

const SINGLE_LETTER = {
  a: 'а', b: 'б', c: 'к', d: 'д', e: 'е', f: 'ф', g: 'г', h: 'г', i: 'і',
  j: 'дж', k: 'к', l: 'л', m: 'м', n: 'н', o: 'о', p: 'п', q: 'к', r: 'р',
  s: 'с', t: 'т', u: 'у', v: 'в', w: 'в', x: 'кс', y: 'і', z: 'з',
}

const VOWELS = 'aeiouy'

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

// "h" after a vowel and before a consonant or the word end is silent: "Johnson", "Sarah".
function isSilentH(lower, index) {
  const previous = lower[index - 1]
  const next = lower[index + 1]
  return (
    lower[index] === 'h' &&
    previous !== undefined &&
    VOWELS.includes(previous) &&
    (next === undefined || !VOWELS.includes(next))
  )
}

function transliterateWord(word) {
  const lower = word.toLowerCase()
  let result = ''
  let index = 0

  while (index < lower.length) {
    const pair = MULTI_LETTER.find(([latin]) => lower.startsWith(latin, index))
    if (pair) {
      result += pair[1]
      index += pair[0].length
      continue
    }
    if (isSilentH(lower, index)) {
      index += 1
      continue
    }
    const char = lower[index]
    result += SINGLE_LETTER[char] ?? char
    index += 1
  }

  const isAllUpper = word.length > 1 && word === word.toUpperCase()
  if (isAllUpper) {
    return result.toUpperCase()
  }
  const startsWithUpper = word[0] !== word[0].toLowerCase()
  return startsWithUpper ? capitalize(result) : result
}

export function transliterate(text) {
  return text.replace(/[A-Za-z]+/g, transliterateWord)
}
