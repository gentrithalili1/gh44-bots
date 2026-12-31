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
  smile: () => [line({ d: 'M180 230Q208 178 236 230M276 230Q304 178 332 230', color: SUIT, width: 19 })],
  glasses: () => [
    line({ d: 'M236 212Q256 200 276 212M158 208L146 202M354 208L366 202', color: SUIT, width: 11 }),
    ...[158, 276].map((x) => ({ ...rect({ x, y: 182, w: 78, h: 72, r: 26 }), stroke: SUIT, width: 11 })),
    ...[188, 306].map((x) => rect({ x, y: 201, w: 18, h: 34, r: 9, fill: SUIT })),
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
  headset: ({ main }) => ({
    back: [line({ d: 'M100 196C92 22 420 22 412 196', color: main, width: 24 })],
    front: [
      line({ d: 'M106 250Q112 320 184 321', color: main, width: 13 }),
      rect({ x: 178, y: 307, w: 54, h: 28, r: 14, fill: main }),
    ],
  }),
  // The brim points back, so the front shows the strap and the gap above it.
  backwardsCap: ({ main, deep }) => ({
    back: [],
    front: [
      rect({ x: 236, y: 28, w: 40, h: 24, r: 12, fill: main }),
      path({ d: 'M112 140C112 72 176 38 256 38C336 38 400 72 400 140Z', fill: main }),
      line({ d: 'M206 46Q166 74 160 122M306 46Q346 74 352 122', color: deep, width: 6 }),
      path({ d: 'M206 128A50 46 0 0 1 306 128Z', fill: SUIT }),
      line({ d: 'M206 128A50 46 0 0 1 306 128', color: deep, width: 7 }),
      rect({ x: 104, y: 124, w: 304, h: 26, r: 13, fill: main }),
    ],
  }),
  beret: ({ main }) => ({
    back: [],
    front: [
      line({ d: 'M268 44L276 22', color: main, width: 16 }),
      path({
        d: 'M122 132C84 84 160 34 262 34C368 34 446 78 414 122C402 140 376 136 348 130C290 120 206 122 150 140C138 144 128 142 122 132Z',
        fill: main,
      }),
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
  calendar: {
    reach: 78,
    handY: 424,
    draw: ({ main, deep }) => [
      rect({ x: 188, y: 356, w: 136, h: 110, r: 18, fill: main }),
      rect({ x: 200, y: 390, w: 112, h: 64, r: 8, fill: SUIT }),
      line({ d: 'M226 350V370M286 350V370', color: SUIT, width: 12 }),
      ...[216, 246, 276].map((x) => rect({ x, y: 398, w: 20, h: 20, r: 5, fill: main })),
      ...[216, 246].map((x) => rect({ x, y: 426, w: 20, h: 20, r: 5, fill: main })),
      rect({ x: 276, y: 426, w: 20, h: 20, r: 5, fill: deep }),
    ],
  },
  laptop: {
    reach: 78,
    handY: 446,
    draw: ({ main, deep }) => [
      rect({ x: 186, y: 350, w: 140, h: 100, r: 14, fill: main }),
      rect({ x: 198, y: 362, w: 116, h: 76, r: 6, fill: deep }),
      line({ d: 'M230 384L214 400L230 416M264 380L248 420M282 384L298 400L282 416', color: SUIT, width: 9 }),
      rect({ x: 176, y: 452, w: 160, h: 24, r: 12, fill: main }),
      line({ d: 'M206 451H306', color: deep, width: 7 }),
    ],
  },
  pencil: {
    reach: 52,
    handY: 446,
    draw: ({ main, deep }) => [
      path({ d: 'M226 404L256 346L286 404Z', fill: SUIT }),
      path({ d: 'M245 367L256 346L267 367Z', fill: deep }),
      path({ d: 'M226 402L241 392L256 402L271 392L286 402V478Q286 488 276 488H236Q226 488 226 478Z', fill: main }),
      line({ d: 'M246 414V456M266 414V456', color: deep, width: 6 }),
      rect({ x: 226, y: 466, w: 60, h: 10, fill: SUIT }),
    ],
  },
}
