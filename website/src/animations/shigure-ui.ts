import type { TransitionAnimation } from 'transition-theme-toggle'

const MASK_URL = 'url("/shigure-ui-smol.gif")'
const STORAGE_KEY = 'theme-switch'
const FAST_WINDOW = 180 * 1000
const SLOW_DURATION = 1750
const FAST_DURATION = 1000
const EASING = 'cubic-bezier(0.7, 0, 0.84, 0)'

const STYLE = `
::view-transition-old(root),
::view-transition-new(root) {
  animation: none;
  mix-blend-mode: normal;
}

::view-transition-new(root) {
  mask-image: ${MASK_URL};
  mask-position: 50%;
  mask-repeat: no-repeat;
  mask-size: 0;
}
`

interface Timing {
  duration: number
  hold: number
}

function getTiming(): Timing {
  const now = Date.now()
  const stored = localStorage.getItem(STORAGE_KEY)
  const previous = stored === null ? NaN : Number(stored)
  const fast = Number.isFinite(previous) && now - previous <= FAST_WINDOW
  localStorage.setItem(STORAGE_KEY, String(now))
  return fast
    ? { duration: FAST_DURATION, hold: 0.875 }
    : { duration: SLOW_DURATION, hold: 0.9 }
}

export const shigureUi: TransitionAnimation = async ({ update }) => {
  if (
    typeof document.startViewTransition !== 'function' ||
    !window.matchMedia('(prefers-reduced-motion: no-preference)').matches
  ) {
    update()
    return
  }

  const { duration, hold } = getTiming()

  const style = document.createElement('style')
  style.textContent = STYLE
  document.head.appendChild(style)

  const transition = document.startViewTransition(update)
  const removeStyle = () => style.remove()
  void transition.finished.then(removeStyle, removeStyle)

  try {
    await transition.ready
  } catch {
    return
  }

  document.documentElement.animate(
    [
      { maskSize: '0', easing: EASING },
      { offset: 0.1, maskSize: '25vmax', easing: EASING },
      { offset: hold, maskSize: '25vmax', easing: EASING },
      { maskSize: '750vmax' },
    ],
    {
      duration,
      fill: 'both',
      pseudoElement: '::view-transition-new(root)',
    },
  )
}
