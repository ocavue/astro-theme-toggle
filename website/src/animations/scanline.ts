import type { TransitionAnimation } from 'transition-theme-toggle'

const still = { opacity: 1, mixBlendMode: 'normal' }
const easing = 'cubic-bezier(0.65, 0, 0.35, 1)'

export const scanline: TransitionAnimation = async ({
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

  const right = window.innerWidth - x
  const bottom = window.innerHeight - y
  const clips = [
    `inset(${y}px ${right}px ${bottom}px ${x}px)`,
    `inset(${y - 1}px 0 ${bottom - 1}px 0)`,
    'inset(0)',
  ]

  const animate = (pseudoElement: string, keyframes: Keyframe[]) => {
    return document.documentElement.animate(keyframes, {
      duration: 700,
      pseudoElement,
    })
  }

  animate('::view-transition-old(root)', [still, still])
  animate(
    '::view-transition-new(root)',
    clips.map((clipPath) => ({ ...still, clipPath, easing })),
  )
}
