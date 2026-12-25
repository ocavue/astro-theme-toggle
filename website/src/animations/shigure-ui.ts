import type {
  AnimationDefinition,
  AnimationGeometry,
  AnimationSpec,
} from 'transition-theme-toggle'

const MASK_URL = 'url("/shigure-ui-smol.gif")'
const STORAGE_KEY = 'theme-switch'
const FAST_WINDOW = 180 * 1000
const EASING = 'cubic-bezier(0.7, 0, 0.84, 0)'

interface Timing {
  duration: number
  hold: number
}

const SLOW_TIMING: Timing = { duration: 1750, hold: 0.9 }
const FAST_TIMING: Timing = { duration: 1000, hold: 0.875 }

function getTiming(): Timing {
  const now = Date.now()
  const stored = localStorage.getItem(STORAGE_KEY)
  const previous = stored === null ? NaN : Number(stored)
  const fast = Number.isFinite(previous) && now - previous <= FAST_WINDOW
  localStorage.setItem(STORAGE_KEY, String(now))
  return fast ? FAST_TIMING : SLOW_TIMING
}

function createSpec(
  { width, height }: AnimationGeometry,
  { duration, hold }: Timing,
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
        { ...mask, offset: hold, maskSize: smallSize, easing: EASING },
        { ...mask, maskSize: fullSize },
      ],
      duration,
    },
  }
}

export const shigureUi: AnimationDefinition = {
  createSpec(geometry) {
    if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
      return {}
    }
    return createSpec(geometry, getTiming())
  },
}

export const shigureUiPreview: AnimationDefinition = {
  createSpec(geometry) {
    return createSpec(geometry, SLOW_TIMING)
  },
}
