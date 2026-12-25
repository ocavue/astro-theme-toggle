import type { TransitionAnimation } from 'transition-theme-toggle'

const still = { opacity: 1, mixBlendMode: 'normal' }

const COUNT = 8
const DURATION = 600

function getStripes(open: number): string {
  const points = Array.from({ length: COUNT }, (_, i) => {
    const top = (i / COUNT) * 100
    const bottom = ((i + open) / COUNT) * 100
    return `0% ${top}%, 100% ${top}%, 100% ${bottom}%, 0% ${bottom}%`
  })
  return `polygon(${points.join(', ')})`
}

export const blinds: TransitionAnimation = async ({ update }) => {
  if (!document.startViewTransition) return update()

  try {
    await document.startViewTransition(update).ready
  } catch {
    return
  }

  const animate = (pseudoElement: string, keyframes: Keyframe[]) => {
    return document.documentElement.animate(keyframes, {
      duration: DURATION,
      pseudoElement,
    })
  }

  animate('::view-transition-old(root)', [still, still])
  animate('::view-transition-new(root)', [
    { ...still, clipPath: getStripes(0), easing: 'ease-in-out' },
    { ...still, clipPath: getStripes(1) },
  ])
}
