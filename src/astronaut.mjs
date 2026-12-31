import { COLORS, SUIT, SUIT_SEAM, SUIT_SHADE, VISOR, VISOR_GLARE } from './palette.mjs'
import { EYES, HEADGEAR, OBJECTS } from './parts.mjs'
import { circle, line, outline, rect, render } from './shapes.mjs'

export const SIZE = 512
const CENTER = SIZE / 2
const OUTLINE_WIDTH = 7

function getPart({ parts, kind, key, bot }) {
  if (!Object.hasOwn(parts, key)) {
    throw new Error(`${bot}: unknown ${kind} "${key}". Use one of: ${Object.keys(parts).join(', ')}`)
  }
  return parts[key]
}

const drawBody = ({ main }) => [
  // backpack
  rect({ x: 146, y: 330, w: 220, h: 112, r: 32, fill: SUIT_SHADE }),
  rect({ x: 146, y: 372, w: 220, h: 10, fill: SUIT_SEAM }),
  // legs and boots
  line({ d: 'M222 420V456M290 420V456', color: SUIT, width: 56 }),
  rect({ x: 194, y: 446, w: 56, h: 10, fill: SUIT_SHADE }),
  rect({ x: 262, y: 446, w: 56, h: 10, fill: SUIT_SHADE }),
  rect({ x: 188, y: 456, w: 64, h: 34, r: 16, fill: main }),
  rect({ x: 260, y: 456, w: 64, h: 34, r: 16, fill: main }),
  // torso and neck ring
  rect({ x: 178, y: 320, w: 156, h: 126, r: 44, fill: SUIT }),
  rect({ x: 192, y: 330, w: 128, h: 22, r: 11, fill: main }),
]

const drawHelmet = ({ main }) => [
  rect({ x: 84, y: 176, w: 40, h: 84, r: 18, fill: main }),
  rect({ x: 388, y: 176, w: 40, h: 84, r: 18, fill: main }),
  rect({ x: 104, y: 92, w: 304, h: 250, r: 118, fill: SUIT }),
  circle({ x: 222, y: 114, r: 5, fill: SUIT_SHADE }),
  circle({ x: 256, y: 112, r: 5, fill: SUIT_SHADE }),
  circle({ x: 290, y: 114, r: 5, fill: SUIT_SHADE }),
  rect({ x: 134, y: 134, w: 244, h: 168, r: 78, fill: SUIT_SHADE }),
  rect({ x: 140, y: 140, w: 232, h: 156, r: 72, fill: VISOR }),
  line({ d: 'M326 160Q350 170 356 196', color: VISOR_GLARE, width: 9 }),
]

function drawHeldObject({ object, color, accent }) {
  const { reach, handY, draw } = object
  const shapes = draw(accent)
  const left = CENTER - reach
  const right = CENTER + reach
  const arms = [
    `M184 370Q128 400 ${left - 4} ${handY + 2}`,
    `M328 370Q384 400 ${right + 4} ${handY + 2}`,
  ].flatMap((d) => [line({ d, color: SUIT_SHADE, width: 54 }), line({ d, color: SUIT, width: 44 })])
  const hands = [left, right].map((x) =>
    circle({ x, y: handY, r: 27, fill: color.main, stroke: color.deep, width: OUTLINE_WIDTH }),
  )
  return [...arms, ...outline({ shapes, color: color.deep, size: OUTLINE_WIDTH }), ...shapes, ...hands]
}

const draw = (shapes) => shapes.map(render).join('\n  ')

function getLayers({ name, color: colorKey, accent: accentKey = colorKey, eyes, headgear = 'none', object }) {
  const color = getPart({ parts: COLORS, kind: 'color', key: colorKey, bot: name })
  const { main: accentMain } = getPart({ parts: COLORS, kind: 'accent', key: accentKey, bot: name })
  const accent = { main: accentMain, deep: color.deep }
  const drawEyes = getPart({ parts: EYES, kind: 'eyes', key: eyes, bot: name })
  const gear = getPart({ parts: HEADGEAR, kind: 'headgear', key: headgear, bot: name })(accent)
  const heldObject = getPart({ parts: OBJECTS, kind: 'object', key: object, bot: name })

  return {
    background: [rect({ x: 0, y: 0, w: SIZE, h: SIZE, fill: color.deep })],
    suit: [...gear.back, ...drawBody(color), ...drawHelmet(color), ...gear.front],
    eyes: drawEyes(),
    object: drawHeldObject({ object: heldObject, color, accent }),
  }
}

export function drawAstronaut(bot) {
  const { background, suit, eyes, object } = getLayers(bot)
  return draw([...background, ...suit, ...eyes, ...object])
}

// No background, and the eyes in their own group so a page can move them.
export function drawFigure(bot) {
  const { suit, eyes, object } = getLayers(bot)
  return `${draw(suit)}<g class="eyes">${draw(eyes)}</g>${draw(object)}`
}

export const toSvg = (bot) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}" width="${SIZE}" height="${SIZE}" role="img" aria-label="${bot.name}">\n  ${drawAstronaut(bot)}\n</svg>\n`
