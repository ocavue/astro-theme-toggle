import type { TransitionAnimation } from 'transition-theme-toggle'

const still = { opacity: 1, mixBlendMode: 'normal' }
const star =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M50 0Q50 50 100 50Q50 50 50 100Q50 50 0 50Q50 50 50 0Z"/></svg>'
const maskImage = `url('data:image/svg+xml,${encodeURIComponent(star)}')`

// The radius of the largest circle inside the star, relative to its half size.
const INNER_RATIO = 0.35
const DURATION = 1100

export const sparkle: TransitionAnimation = async ({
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

  const w = window.innerWidth
  const h = window.innerHeight
  const reach = Math.hypot(Math.max(x, w - x), Math.max(y, h - y))
  const small = Math.max(w, h) / 4
  const full = (2 * reach) / INNER_RATIO

  const frame = (size: number, offset: number, easing: string): Keyframe => ({
    ...still,
    maskImage,
    maskRepeat: 'no-repeat',
    maskSize: `${size}px`,
    maskPosition: `${x - size / 2}px ${y - size / 2}px`,
    offset,
    easing,
  })

  const animate = (pseudoElement: string, keyframes: Keyframe[]) => {
    return document.documentElement.animate(keyframes, {
      duration: DURATION,
      pseudoElement,
    })
  }

  animate('::view-transition-old(root)', [still, still])
  animate('::view-transition-new(root)', [
    frame(0, 0, 'cubic-bezier(0.34, 1.56, 0.64, 1)'),
    frame(small, 0.3, 'linear'),
    frame(small, 0.5, 'cubic-bezier(0.7, 0, 0.84, 0)'),
    frame(full, 1, 'linear'),
  ])
}
