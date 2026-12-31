#!/usr/bin/env node
// Build every bot in src/bots.mjs as SVG and PNG, plus docs/overview.png, docs/banner.png and index.html.
//
// Run from anywhere:  node scripts/build.mjs
// PNGs are rendered by Chrome. Set CHROME_PATH when it is not in the default macOS location.
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { SIZE, drawAstronaut, toSvg } from '../src/astronaut.mjs'
import { BANNER, toBanner } from '../src/banner.mjs'
import { BOTS } from '../src/bots.mjs'
import { toPage } from '../src/page.mjs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const CHROME = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const OVERVIEW = { columns: 3, tile: 320, gap: 24, radius: 72 }

const temp = mkdtempSync(join(tmpdir(), 'gh44-bots-'))

function renderPng({ svgPath, pngPath, width, height }) {
  rmSync(pngPath, { force: true })
  execFileSync(
    CHROME,
    [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--force-device-scale-factor=1',
      '--default-background-color=00000000',
      `--user-data-dir=${join(temp, 'chrome')}`,
      `--window-size=${width},${height}`,
      `--screenshot=${pngPath}`,
      pathToFileURL(svgPath).href,
    ],
    { stdio: 'ignore' },
  )
  statSync(pngPath) // Chrome can exit 0 without writing the file
}

function getOverview() {
  const { columns, tile, gap, radius } = OVERVIEW
  const rows = Math.ceil(BOTS.length / columns)
  const width = columns * tile + (columns + 1) * gap
  const height = rows * tile + (rows + 1) * gap
  const tiles = BOTS.map((bot, index) => {
    const x = gap + (index % columns) * (tile + gap)
    const y = gap + Math.floor(index / columns) * (tile + gap)
    return `<g transform="translate(${x} ${y}) scale(${tile / SIZE})" clip-path="url(#tile)">${drawAstronaut(bot)}</g>`
  })
  const clip = `<clipPath id="tile"><rect width="${SIZE}" height="${SIZE}" rx="${(radius * SIZE) / tile}"/></clipPath>`
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${clip}${tiles.join('')}</svg>`
  return { svg, width, height }
}

try {
  mkdirSync(join(ROOT, 'docs'), { recursive: true })

  for (const bot of BOTS) {
    const folder = join(ROOT, 'bots', bot.name)
    mkdirSync(folder, { recursive: true })
    const svgPath = join(folder, `${bot.name}.svg`)
    writeFileSync(svgPath, toSvg(bot))
    renderPng({ svgPath, pngPath: join(folder, `${bot.name}.png`), width: SIZE, height: SIZE })
    console.log(`bots/${bot.name}/`)
  }

  const { svg, width, height } = getOverview()
  const svgPath = join(temp, 'overview.svg')
  writeFileSync(svgPath, svg)
  renderPng({ svgPath, pngPath: join(ROOT, 'docs', 'overview.png'), width, height })
  console.log('docs/overview.png')

  const bannerPath = join(temp, 'banner.svg')
  const font = readFileSync(join(ROOT, 'fonts', 'Lilex.woff2'), 'base64')
  writeFileSync(bannerPath, toBanner({ bot: BOTS[0], font }))
  renderPng({ svgPath: bannerPath, pngPath: join(ROOT, 'docs', 'banner.png'), ...BANNER })
  console.log('docs/banner.png')

  writeFileSync(join(ROOT, 'index.html'), toPage(BOTS))
  console.log('index.html')
} finally {
  rmSync(temp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
}
