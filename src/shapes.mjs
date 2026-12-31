// Shapes are plain data, so an object can be drawn twice: once as its outline, once as itself.
export const rect = ({ x, y, w, h, r = 0, fill, rotate }) => ({
  tag: 'rect',
  attrs: { x, y, width: w, height: h, rx: r, ...(rotate ? { transform: `rotate(${rotate})` } : {}) },
  fill,
})
export const circle = ({ x, y, r, fill, stroke, width }) => ({
  tag: 'circle',
  attrs: { cx: x, cy: y, r },
  fill,
  stroke,
  width,
})
export const path = ({ d, fill }) => ({ tag: 'path', attrs: { d }, fill })
export const line = ({ d, color, width }) => ({ tag: 'path', attrs: { d }, stroke: color, width })

const toAttrs = (attrs) =>
  Object.entries(attrs)
    .map(([key, value]) => ` ${key}="${value}"`)
    .join('')

export function render({ tag, attrs, fill = 'none', stroke, width }) {
  const strokeAttrs = stroke
    ? { stroke, 'stroke-width': width, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }
    : {}
  return `<${tag}${toAttrs({ ...attrs, fill, ...strokeAttrs })}/>`
}

// The same shapes in one color, grown by `size` on every side.
export function outline({ shapes, color, size }) {
  return shapes.map((shape) => ({
    ...shape,
    fill: shape.fill ? color : undefined,
    stroke: color,
    width: (shape.width ?? 0) + size * 2,
  }))
}
