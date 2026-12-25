import type { TransitionAnimation } from 'transition-theme-toggle'

const still = { opacity: 1, mixBlendMode: 'normal' }

const SLICES = 5
const FRAMES = 6
const DURATION = 450

function getSlices(): string {
  const points = Array.from({ length: SLICES }, () => {
    const top = Math.random() * 100
    const bottom = top + Math.random() * 20
    return `0% ${top}%, 100% ${top}%, 100% ${bottom}%, 0% ${bottom}%`
  })
  return `polygon(${points.join(', ')})`
}

export const glitch: TransitionAnimation = async ({ update }) => {
  if (!document.startViewTransition) return update()

  try {
    await document.startViewTransition(update).ready
  } catch {
    return
  }

  const frames = Array.from({ length: FRAMES }, () => ({
    ...still,
    clipPath: getSlices(),
    easing: 'steps(1, end)',
  }))

  const animate = (pseudoElement: string, keyframes: Keyframe[]) => {
    return document.documentElement.animate(keyframes, {
      duration: DURATION,
      pseudoElement,
    })
  }

  animate('::view-transition-old(root)', [still, still])
  animate('::view-transition-new(root)', [
    ...frames,
    { ...still, clipPath: 'inset(0)' },
  ])
}
