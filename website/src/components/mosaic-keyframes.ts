const COLUMNS = 6
const ROWS = 4
const FRAMES = 6
const GROW_RATIO = 0.4

// The size of the preview, and the point where the animation starts.
const WIDTH = 160
const HEIGHT = 100
const ORIGIN_X = 144
const ORIGIN_Y = 16

const SIZE = WIDTH / COLUMNS

interface Cell {
  x: number
  y: number
  distance: number
}

const cells: Cell[] = Array.from({ length: COLUMNS * ROWS }, (_, i) => {
  const x = ((i % COLUMNS) + 0.5) * SIZE
  const y = (Math.floor(i / COLUMNS) + 0.5) * SIZE
  return { x, y, distance: Math.hypot(x - ORIGIN_X, y - ORIGIN_Y) }
})

const maxDistance = Math.max(...cells.map((cell) => cell.distance))

function formatPoint(x: number, y: number): string {
  const left = ((x / WIDTH) * 100).toFixed(1)
  const top = ((y / HEIGHT) * 100).toFixed(1)
  return `${left}% ${top}%`
}

function getClipPath(progress: number): string {
  const corners: string[] = []
  const returnPath: string[] = []
  for (const { x, y, distance } of cells) {
    const delay = (distance / maxDistance) * (1 - GROW_RATIO)
    const grown = Math.min(Math.max((progress - delay) / GROW_RATIO, 0), 1)
    const half = (SIZE / 2 + 1) * grown
    const start = formatPoint(x - half, y - half)
    corners.push(
      start,
      formatPoint(x + half, y - half),
      formatPoint(x + half, y + half),
      formatPoint(x - half, y + half),
      start,
    )
    returnPath.unshift(start)
  }
  return `polygon(${[...corners, ...returnPath].join(',')})`
}

/**
 * The CSS keyframes of the `mosaic` preview. They follow the same steps as
 * the `mosaic` animation, on a smaller grid.
 */
export const mosaicKeyframes: string = [
  '@keyframes preview-mosaic{',
  ...Array.from({ length: FRAMES + 1 }, (_, i) => {
    const progress = i / FRAMES
    return `${(progress * 100).toFixed(1)}%{clip-path:${getClipPath(progress)}}`
  }),
  '}',
].join('')
