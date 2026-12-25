import type { TransitionAnimation } from './types.ts'

/**
 * The name of a built-in animation.
 */
export type AnimationName =
  | 'ripple'
  | 'sparkle'
  | 'sunburst'
  | 'mosaic'
  | 'iris'
  | 'heart'
  | 'clock'
  | 'circle'
  | 'diamond'
  | 'hexagon'
  | 'square'
  | 'diagonal'
  | 'wipe'
  | 'sweep'
  | 'split'
  | 'scanline'
  | 'blinds'
  | 'blur'
  | 'zoom'
  | 'fade'
  | 'none'

const loaders = {
  ripple: () => import('../presets/ripple.ts').then((module) => module.ripple),
  sparkle: () => {
    return import('../presets/sparkle.ts').then((module) => module.sparkle)
  },
  sunburst: () => {
    return import('../presets/sunburst.ts').then((module) => module.sunburst)
  },
  mosaic: () => import('../presets/mosaic.ts').then((module) => module.mosaic),
  iris: () => import('../presets/iris.ts').then((module) => module.iris),
  heart: () => import('../presets/heart.ts').then((module) => module.heart),
  clock: () => import('../presets/clock.ts').then((module) => module.clock),
  circle: () => import('../presets/circle.ts').then((module) => module.circle),
  diamond: () => {
    return import('../presets/diamond.ts').then((module) => module.diamond)
  },
  hexagon: () => {
    return import('../presets/hexagon.ts').then((module) => module.hexagon)
  },
  square: () => import('../presets/square.ts').then((module) => module.square),
  diagonal: () => {
    return import('../presets/diagonal.ts').then((module) => module.diagonal)
  },
  wipe: () => import('../presets/wipe.ts').then((module) => module.wipe),
  sweep: () => import('../presets/sweep.ts').then((module) => module.sweep),
  split: () => import('../presets/split.ts').then((module) => module.split),
  scanline: () => {
    return import('../presets/scanline.ts').then((module) => module.scanline)
  },
  blinds: () => import('../presets/blinds.ts').then((module) => module.blinds),
  blur: () => import('../presets/blur.ts').then((module) => module.blur),
  zoom: () => import('../presets/zoom.ts').then((module) => module.zoom),
  fade: () => import('../presets/fade.ts').then((module) => module.fade),
  none: () => import('../presets/none.ts').then((module) => module.none),
} satisfies Record<AnimationName, () => Promise<TransitionAnimation>>

/**
 * A built-in animation name, or your own animation function.
 */
export type AnimationInput = AnimationName | TransitionAnimation

/**
 * @internal
 */
export const DEFAULT_ANIMATION: AnimationName = 'ripple'

/**
 * @internal
 */
export function isAnimationName(name: unknown): name is AnimationName {
  return typeof name === 'string' && Object.hasOwn(loaders, name)
}

/**
 * Loads the code of a built-in animation.
 *
 * @internal
 */
export function loadAnimation(
  name: AnimationName,
): Promise<TransitionAnimation> {
  if (isAnimationName(name)) {
    return loaders[name]()
  } else {
    console.warn(`[transition-theme-toggle] Unknown animation name "${name}".`)
    return loaders[DEFAULT_ANIMATION]()
  }
}

/**
 * Returns the name of the built-in animation that the input selects. Returns
 * `undefined` for an animation function.
 *
 * @internal
 */
export function getAnimationName(
  animation: AnimationInput | null | undefined,
): AnimationName | undefined {
  return typeof animation === 'function'
    ? undefined
    : (animation ?? DEFAULT_ANIMATION)
}

/**
 * Downloads a built-in animation ahead of the first toggle.
 */
export function preloadAnimation(name: AnimationName): void {
  if (typeof window === 'undefined') return
  void loadAnimation(name)
}
