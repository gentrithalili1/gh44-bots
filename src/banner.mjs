import { SIZE, drawFigure } from './astronaut.mjs'
import { COLORS } from './palette.mjs'

export const BANNER = { width: 2560, height: 640 }
const STAR_COUNT = 46
const EDGE = 20 // the colored bar at the bottom

// A fixed seed keeps the sky the same on every build. No stars behind the text.
function drawStars() {
  let seed = 44
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const stars = Array.from({ length: STAR_COUNT }, () => ({
    x: random() * BANNER.width,
    y: random() * (BANNER.height - 28),
    r: 0.7 + random() * 2.2,
    opacity: 0.15 + random() * 0.45,
  }))
  return stars
    .filter(({ x, y }) => !(x > 740 && x < 1500 && y > 170 && y < 530))
    .map(({ x, y, r, opacity }) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" opacity="${opacity.toFixed(2)}"/>`)
    .join('')
}

// `font` is Lilex as base64 woff2, so the banner needs no installed font.
export function toBanner({ bot, font }) {
  const { width, height } = BANNER
  const { main } = COLORS[bot.color]
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" font-family="Lilex" font-weight="700">
  <style>@font-face { font-family: Lilex; src: url("data:font/woff2;base64,${font}") format("woff2"); font-weight: 100 700; }</style>
  <radialGradient id="glow"><stop offset="0" stop-color="${main}" stop-opacity=".16"/><stop offset="1" stop-color="${main}" stop-opacity="0"/></radialGradient>
  <rect width="${width}" height="${height}" fill="#1A1B1D"/>
  <g fill="#DFE1E5">${drawStars()}</g>
  <circle cx="380" cy="310" r="270" fill="url(#glow)"/>
  <g transform="translate(380 310) rotate(-8) scale(.92) translate(${-SIZE / 2} -258)">${drawFigure(bot)}</g>
  <text x="760" y="242" font-size="60" fill="#A8ABB2">gh44</text>
  <text x="752" y="402" font-size="192" letter-spacing="-7.7" fill="${main}">bots</text>
  <rect y="${height - EDGE}" width="${width}" height="${EDGE}" fill="${main}"/>
</svg>`
}
