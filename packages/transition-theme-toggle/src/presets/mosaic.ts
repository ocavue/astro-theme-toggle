import { animateReveal } from '../animations/reveal.ts'
import type {
  RevealAnimationOptions,
  TransitionAnimationOptions,
} from '../animations/types.ts'
import { startPlainViewTransition } from '../animations/view-transition.ts'

const COLUMNS = 12
const FRAMES = 16

// The part of the duration that one cell takes to grow.
const GROW_RATIO = 0.4

interface Cell {
  x: number
  y: number
  delay: number
}

function getCells(x: number, y: number, size: number): Cell[] {
  const rows = Math.ceil(window.innerHeight / size)
  const cells = Array.from({ length: COLUMNS * rows }, (_, i) => {
    const cellX = ((i % COLUMNS) + 0.5) * size
    const cellY = (Math.floor(i / COLUMNS) + 0.5) * size
    return { x: cellX, y: cellY, delay: Math.hypot(cellX - x, cellY - y) }
  })
  const maxDelay = Math.max(...cells.map((cell) => cell.delay))
  for (const cell of cells) {
    cell.delay = (cell.delay / maxDelay) * (1 - GROW_RATIO)
  }
  return cells
}

function getClipPath(cells: Cell[], size: number, progress: number): string {
  const corners: string[] = []
  const returnPath: string[] = []
  for (const { x, y, delay } of cells) {
    const grown = Math.min(Math.max((progress - delay) / GROW_RATIO, 0), 1)
    const half = Math.round((size / 2 + 1) * grown)
    const start = `${x - half}px ${y - half}px`
    corners.push(
      start,
      `${x + half}px ${y - half}px`,
      `${x + half}px ${y + half}px`,
      `${x - half}px ${y + half}px`,
      start,
    )
    returnPath.unshift(start)
  }
  return `polygon(${[...corners, ...returnPath].join(', ')})`
}

export default async function mosaic(
  { update, clientX: x, clientY: y }: TransitionAnimationOptions,
  config?: RevealAnimationOptions,
): Promise<void> {
  if (!(await startPlainViewTransition(update))) return

  const size = window.innerWidth / COLUMNS
  const cells = getCells(x, y, size)

  animateReveal(
    {
      clipPath: Array.from({ length: FRAMES + 1 }, (_, i) => {
        return getClipPath(cells, size, i / FRAMES)
      }),
    },
    config?.duration ?? 700,
    config?.easing ?? 'linear',
    config?.reverse ?? false,
  )
}
