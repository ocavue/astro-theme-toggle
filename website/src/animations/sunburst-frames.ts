import type { TransitionAnimationOptions } from 'transition-theme-toggle'

// TODO: Temporary. Remove this file when one sunburst variant is chosen.

const still = { opacity: 1, mixBlendMode: 'normal' }

const STEPS = 40

export const RAYS = 12
export const SECTOR = 360 / RAYS

export interface SunburstContext {
  x: number
  y: number
  reach: number
}

export function getRays(
  { x, y }: SunburstContext,
  angle: number,
  rotation: number,
): string {
  return `repeating-conic-gradient(from ${rotation - angle / 2}deg at ${x}px ${y}px, #000 0 ${angle}deg, #0000 0 ${SECTOR}deg)`
}

export function getDisc({ x, y }: SunburstContext, radius: number): string {
  return `radial-gradient(circle at ${x}px ${y}px, #000 ${radius}px, #0000 ${radius}px)`
}

export function clamp(value: number): number {
  return Math.min(Math.max(value, 0), 1)
}

export async function animateSunburst(
  { update, clientX: x, clientY: y }: TransitionAnimationOptions,
  duration: number,
  getFrame: (progress: number, context: SunburstContext) => Keyframe,
): Promise<void> {
  if (!document.startViewTransition) return update()

  try {
    await document.startViewTransition(update).ready
  } catch {
    return
  }

  const reach = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  )
  const context = { x, y, reach }
  const frames = Array.from({ length: STEPS + 1 }, (_, i) => ({
    ...still,
    ...getFrame(i / STEPS, context),
  }))

  const animate = (pseudoElement: string, keyframes: Keyframe[]) => {
    return document.documentElement.animate(keyframes, {
      duration,
      pseudoElement,
    })
  }

  animate('::view-transition-old(root)', [still, still])
  animate('::view-transition-new(root)', frames)
}
