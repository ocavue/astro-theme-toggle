import { applyAnimationSpec } from '../animations/apply.ts'
import { createRevealSpec } from '../animations/reveal.ts'
import type { AnimationGeometry, AnimationSpec } from '../animations/spec.ts'
import type {
  RevealAnimationOptions,
  TransitionAnimationOptions,
} from '../animations/types.ts'
import { startPlainViewTransition } from '../animations/view-transition.ts'

const COLUMNS = 12
const FRAMES = 16
const GROW_RATIO = 0.4

interface Cell {
  x: number
  y: number
  delay: number
}

function getCells(
  width: number,
  height: number,
  x: number,
  y: number,
  size: number,
): Cell[] {
  const rows = Math.ceil(height / size)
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

export function getSpec(
  { width, height, x, y }: AnimationGeometry,
  config?: RevealAnimationOptions,
): AnimationSpec {
  const size = width / COLUMNS
  const cells = getCells(width, height, x, y, size)

  return createRevealSpec(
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

export default async function mosaic(
  { update, clientX: x, clientY: y }: TransitionAnimationOptions,
  config?: RevealAnimationOptions,
): Promise<void> {
  if (!(await startPlainViewTransition(update))) return

  applyAnimationSpec(
    getSpec(
      { width: window.innerWidth, height: window.innerHeight, x, y },
      config,
    ),
  )
}
