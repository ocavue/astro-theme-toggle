import type { TransitionAnimation } from 'transition-theme-toggle'

const still = { opacity: 1, mixBlendMode: 'normal' }

const STEPS = 60
const DURATION = 600

export const clock: TransitionAnimation = async ({
  update,
  clientX: x,
  clientY: y,
}) => {
  if (!document.startViewTransition) return update()

  try {
    await document.startViewTransition(update).ready
  } catch {
    return
  }

  const frames = Array.from({ length: STEPS + 1 }, (_, i) => ({
    ...still,
    maskImage: `conic-gradient(at ${x}px ${y}px, #000 ${(i / STEPS) * 360}deg, #0000 0)`,
  }))

  const animate = (pseudoElement: string, keyframes: Keyframe[]) => {
    return document.documentElement.animate(keyframes, {
      duration: DURATION,
      pseudoElement,
    })
  }

  animate('::view-transition-old(root)', [still, still])
  animate('::view-transition-new(root)', frames)
}
