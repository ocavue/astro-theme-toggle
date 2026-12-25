import type { TransitionAnimation } from 'transition-theme-toggle'

export const sparkle: TransitionAnimation = async ({ update }) => {
  await document.startViewTransition(update).ready

  const root = document.documentElement
  const options = { duration: 1100, easing: 'cubic-bezier(0.7, 0, 0.84, 0)' }
  const still = { opacity: 1, mixBlendMode: 'normal' }
  const mask = {
    ...still,
    maskImage: 'url("/sparkle.svg")',
    maskPosition: 'center',
    maskRepeat: 'no-repeat',
  }

  root.animate([still, still], {
    ...options,
    pseudoElement: '::view-transition-old(root)',
  })
  root.animate(
    [
      { ...mask, maskSize: '0', offset: 0 },
      { ...mask, maskSize: '25vmax', offset: 0.15 },
      { ...mask, maskSize: '25vmax', offset: 0.6 },
      { ...mask, maskSize: '750vmax', offset: 1 },
    ],
    { ...options, pseudoElement: '::view-transition-new(root)' },
  )
}
