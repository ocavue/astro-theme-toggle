import type { TransitionAnimation } from 'transition-theme-toggle'
import {
  applyAnimationSpec,
  type AnimationGeometry,
  type AnimationSpec,
} from 'transition-theme-toggle/internal'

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
`

export interface ShigureTiming {
  duration: number
  hold: number
}

const SLOW_TIMING: ShigureTiming = { duration: SLOW_DURATION, hold: 0.9 }
const FAST_TIMING: ShigureTiming = { duration: FAST_DURATION, hold: 0.875 }

function getTiming(): ShigureTiming {
  const now = Date.now()
  const stored = localStorage.getItem(STORAGE_KEY)
  const previous = stored === null ? NaN : Number(stored)
  const fast = Number.isFinite(previous) && now - previous <= FAST_WINDOW
  localStorage.setItem(STORAGE_KEY, String(now))
  return fast ? FAST_TIMING : SLOW_TIMING
}

export function getSpec(
  { width, height }: AnimationGeometry,
  timing: ShigureTiming = SLOW_TIMING,
): AnimationSpec {
  const reach = Math.max(width, height)
  const smallSize = `${reach * 0.25}px`
  const fullSize = `${reach * 7.5}px`
  const mask = {
    maskImage: MASK_URL,
    maskPosition: '50%',
    maskRepeat: 'no-repeat',
  }

  return {
    new: {
      keyframes: [
        { ...mask, maskSize: '0px', easing: EASING },
        { ...mask, offset: 0.1, maskSize: smallSize, easing: EASING },
        { ...mask, offset: timing.hold, maskSize: smallSize, easing: EASING },
        { ...mask, maskSize: fullSize },
      ],
      duration: timing.duration,
    },
  }
}

export const shigureUi: TransitionAnimation = async ({ update }) => {
  if (
    typeof document.startViewTransition !== 'function' ||
    !window.matchMedia('(prefers-reduced-motion: no-preference)').matches
  ) {
    update()
    return
  }

  const timing = getTiming()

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

  applyAnimationSpec(
    getSpec(
      { width: window.innerWidth, height: window.innerHeight, x: 0, y: 0 },
      timing,
    ),
  )
}
