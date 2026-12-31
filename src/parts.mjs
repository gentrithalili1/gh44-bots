import { SUIT, VISOR } from './palette.mjs'
import { circle, line, path, rect } from './shapes.mjs'

const LEFT_EYE = 208
const RIGHT_EYE = 304

// Drawn on the visor, around y = 216.
export const EYES = {
  steady: () => [
    rect({ x: 200, y: 186, w: 26, h: 60, r: 13, fill: SUIT }),
    rect({ x: 286, y: 186, w: 26, h: 60, r: 13, fill: SUIT }),
  ],
  squint: () => [
    circle({ x: LEFT_EYE, y: 216, r: 30, stroke: SUIT, width: 17 }),
    rect({ x: 280, y: 207, w: 56, h: 18, r: 9, fill: SUIT }),
  ],
  alert: () =>
    [206, 306].flatMap((x) => [circle({ x, y: 216, r: 33, fill: SUIT }), circle({ x, y: 216, r: 12, fill: VISOR })]),
  lookingUp: () => [226, 314].map((x) => circle({ x, y: 196, r: 21, fill: SUIT })),
  square: () => [190, 278].map((x) => rect({ x, y: 204, w: 44, h: 44, r: 5, fill: SUIT })),
  wink: () => [
    rect({ x: 200, y: 186, w: 26, h: 60, r: 13, fill: SUIT }),
    line({ d: `M278 228L${RIGHT_EYE} 200L330 228`, color: SUIT, width: 18 }),
  ],
}

// `back` is drawn behind the helmet, `front` on top of it.
export const HEADGEAR = {
  none: () => ({ back: [], front: [] }),
  rays: ({ main }) => ({
    back: [-60, -36, -12, 12, 36, 60].map((angle) =>
      rect({ x: 243, y: 18, w: 26, h: 62, r: 13, fill: main, rotate: `${angle} 256 216` }),
    ),
    front: [],
  }),
  ring: ({ main }) => {
    const half = (sweep) => {
      const arc = line({ d: `M28 270A228 58 0 0 ${sweep} 484 270`, color: main, width: 20 })
      return { ...arc, attrs: { ...arc.attrs, transform: 'rotate(-10 256 262)' } }
    }
    return { back: [half(1)], front: [half(0)] }
  },
  flame: ({ main }) => ({
    back: [
      path({
        d: 'M176 130C164 82 206 74 204 24C236 38 248 58 252 80C268 64 276 42 270 12C324 38 350 84 334 130Z',
        fill: main,
      }),
    ],
    front: [],
  }),
  antenna: ({ main }) => ({
    back: [line({ d: 'M286 110L312 54', color: SUIT, width: 16 }), circle({ x: 318, y: 44, r: 27, fill: main })],
    front: [],
  }),
  antennae: ({ main }) => ({
    back: [
      line({ d: 'M190 120L166 62M322 120L346 62', color: SUIT, width: 18 }),
      circle({ x: 163, y: 56, r: 20, fill: main }),
      circle({ x: 349, y: 56, r: 20, fill: main }),
    ],
    front: [],
  }),
  hardHat: ({ main }) => ({
    back: [],
    front: [
      path({ d: 'M126 144C134 82 190 58 256 58C322 58 378 82 386 144Z', fill: main }),
      rect({ x: 104, y: 130, w: 304, h: 30, r: 15, fill: main }),
      rect({ x: 238, y: 46, w: 36, h: 70, r: 14, fill: main }),
    ],
  }),
}

// Centered on x = 256, between y = 346 and y = 490.
// `reach` is the distance from the center to each hand, `handY` the height of the hands.
export const OBJECTS = {
  clipboard: {
    reach: 62,
    handY: 426,
    draw: ({ main, deep }) => [
      rect({ x: 202, y: 356, w: 108, h: 122, r: 16, fill: main }),
      rect({ x: 214, y: 374, w: 84, h: 92, r: 8, fill: SUIT }),
      rect({ x: 232, y: 346, w: 48, h: 24, r: 8, fill: deep }),
      line({ d: 'M226 396L233 403L244 390M226 424L233 431L244 418', color: main, width: 7 }),
      line({ d: 'M256 397H284M256 425H284M230 450H272', color: deep, width: 7 }),
    ],
  },
  magnifier: {
    reach: 37,
    handY: 464,
    draw: ({ main, deep }) => [
      rect({ x: 243, y: 420, w: 26, h: 70, r: 12, fill: SUIT }),
      circle({ x: 256, y: 388, r: 45, fill: deep, stroke: main, width: 16 }),
      line({ d: 'M232 386A24 24 0 0 1 254 363', color: SUIT, width: 9 }),
    ],
  },
  extinguisher: {
    reach: 56,
    handY: 426,
    draw: ({ main }) => [
      line({ d: 'M262 366H290Q312 368 312 400', color: VISOR, width: 11 }),
      path({
        d: 'M218 410Q218 382 256 382Q294 382 294 410V470Q294 484 280 484H232Q218 484 218 470Z',
        fill: main,
      }),
      rect({ x: 243, y: 360, w: 26, h: 26, r: 4, fill: SUIT }),
      line({ d: 'M228 350L272 358', color: SUIT, width: 12 }),
      rect({ x: 218, y: 424, w: 76, h: 30, fill: SUIT }),
      rect({ x: 232, y: 434, w: 48, h: 10, r: 5, fill: main }),
    ],
  },
  book: {
    reach: 78,
    handY: 426,
    draw: ({ main, deep }) => [
      path({
        d: 'M256 382C234 366 208 362 180 366V464C208 460 234 464 256 480C278 464 304 460 332 464V366C304 362 278 366 256 382Z',
        fill: main,
      }),
      path({
        d: 'M256 390C236 376 214 372 190 374V452C214 450 238 454 256 468C274 454 298 450 322 452V374C298 372 276 376 256 390Z',
        fill: SUIT,
      }),
      line({ d: 'M256 394V462', color: deep, width: 6 }),
      line({
        d: 'M206 394Q224 394 238 402M206 418Q224 418 238 426M306 394Q288 394 274 402M306 418Q288 418 274 426',
        color: main,
        width: 7,
      }),
    ],
  },
  hammer: {
    reach: 62,
    handY: 426,
    draw: ({ main, deep }) => [
      rect({ x: 245, y: 376, w: 22, h: 112, r: 10, fill: SUIT }),
      rect({ x: 198, y: 354, w: 116, h: 48, r: 12, fill: main }),
      rect({ x: 198, y: 354, w: 26, h: 48, r: 10, fill: deep }),
      rect({ x: 203, y: 359, w: 20, h: 38, r: 7, fill: main }),
    ],
  },
  flask: {
    reach: 60,
    handY: 426,
    draw: ({ main }) => [
      path({ d: 'M236 358H276V398L310 454Q318 478 294 478H218Q194 478 202 454L236 398Z', fill: SUIT }),
      path({ d: 'M226 430H286L300 455Q305 468 291 468H221Q207 468 212 455Z', fill: main }),
      rect({ x: 226, y: 348, w: 60, h: 18, r: 9, fill: main }),
      circle({ x: 246, y: 412, r: 6, fill: main }),
      circle({ x: 264, y: 398, r: 5, fill: main }),
    ],
  },
}
