import type {
  AnimationTimingOptions,
  RevealAnimationOptions,
  SparkleAnimationOptions,
  TransitionAnimation,
  TransitionAnimationOptions,
} from './types.ts'

interface AnimationOptionsMap {
  ripple: RevealAnimationOptions
  circle: RevealAnimationOptions
  mosaic: RevealAnimationOptions
  sweep: RevealAnimationOptions
  wipe: RevealAnimationOptions
  diagonal: RevealAnimationOptions
  blur: AnimationTimingOptions
  zoom: AnimationTimingOptions
  diamond: RevealAnimationOptions
  hexagon: RevealAnimationOptions
  square: RevealAnimationOptions
  split: RevealAnimationOptions
  scanline: RevealAnimationOptions
  sparkle: SparkleAnimationOptions
  heart: RevealAnimationOptions
  clock: RevealAnimationOptions
}

type ConfigurableAnimationName = keyof AnimationOptionsMap

type PlainAnimationName = 'fade' | 'none'

/**
 * The name of a built-in animation.
 */
export type AnimationName = ConfigurableAnimationName | PlainAnimationName

/**
 * A built-in animation with its options.
 */
export type AnimationConfig =
  | {
      [Name in ConfigurableAnimationName]: {
        name: Name
      } & AnimationOptionsMap[Name]
    }[ConfigurableAnimationName]
  | { name: PlainAnimationName }

type PresetAnimation<Options> = (
  options: TransitionAnimationOptions,
  config?: Options,
) => void | Promise<void>

const loaders: {
  [Name in ConfigurableAnimationName]: () => Promise<
    PresetAnimation<AnimationOptionsMap[Name]>
  >
} & {
  [Name in PlainAnimationName]: () => Promise<TransitionAnimation> // FIXME: Promise<TransitionAnimation> => Promise<{default: TransitionAnimation}>
} = {
  ripple: () => import('../presets/ripple.ts').then((module) => module.default),
  circle: () => import('../presets/circle.ts').then((module) => module.default),
  mosaic: () => import('../presets/mosaic.ts').then((module) => module.default),
  sweep: () => import('../presets/sweep.ts').then((module) => module.default), // FIXME: remove .then((module) => module.default) and remove all "return" in "loaders"
  wipe: () => import('../presets/wipe.ts').then((module) => module.default),
  diagonal: () => {
    return import('../presets/diagonal.ts').then((module) => module.default)
  },
  blur: () => import('../presets/blur.ts').then((module) => module.default),
  zoom: () => import('../presets/zoom.ts').then((module) => module.default),
  fade: () => import('../presets/fade.ts').then((module) => module.default),
  diamond: () => {
    return import('../presets/diamond.ts').then((module) => module.default)
  },
  hexagon: () => {
    return import('../presets/hexagon.ts').then((module) => module.default)
  },
  square: () => import('../presets/square.ts').then((module) => module.default),
  split: () => import('../presets/split.ts').then((module) => module.default),
  scanline: () => {
    return import('../presets/scanline.ts').then((module) => module.default)
  },
  sparkle: () => {
    // fixme: remove this return
    return import('../presets/sparkle.ts').then((module) => module.default)
  },
  heart: () => import('../presets/heart.ts').then((module) => module.default),
  clock: () => import('../presets/clock.ts').then((module) => module.default),
  none: () => import('../presets/none.ts').then((module) => module.default),
}

/**
 * A built-in animation name, a built-in animation with its options, or your
 * own animation function.
 */
export type AnimationInput =
  AnimationName | AnimationConfig | TransitionAnimation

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
 * Reads the value of an animation attribute: the name of a built-in
 * animation, or a built-in animation with its options as JSON.
 *
 * @internal
 */
export function parseAnimation(
  value: string | null,
): AnimationName | AnimationConfig | undefined {
  if (isAnimationName(value)) return value
  // FIXME: do not use startsiwth because it can have whitespace before the {, . just use includes('{') and check if it is a valid JSON
  if (!value?.startsWith('{')) return
  try {
    const config = JSON.parse(value) as { name?: unknown }
    return isAnimationName(config.name)
      ? (config as AnimationConfig)
      : undefined
  } catch {
    return
  }
}

/**
 * Writes a built-in animation as the value of an animation attribute.
 *
 * @internal
 */
export function stringifyAnimation(
  animation: AnimationName | AnimationConfig,
): string {
  return typeof animation === 'string' ? animation : JSON.stringify(animation)
}

/**
 * Loads the code of a built-in animation.
 *
 * @internal
 */
export async function loadAnimation(
  animation: AnimationName | AnimationConfig,
): Promise<TransitionAnimation> {
  const config = typeof animation === 'string' ? { name: animation } : animation
  let { name } = config
  if (!isAnimationName(name)) {
    console.warn(
      `[transition-theme-toggle] Unknown animation name "${String(name)}".`,
    )
    name = DEFAULT_ANIMATION
  }
  const preset = (await loaders[name]()) as PresetAnimation<AnimationConfig>
  return (options) => preset(options, config)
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
  if (typeof animation === 'function') return
  if (typeof animation === 'object' && animation) return animation.name
  return animation ?? DEFAULT_ANIMATION
}

/**
 * Downloads a built-in animation ahead of the first toggle.
 */
export function preloadAnimation(name: AnimationName): void {
  if (typeof window === 'undefined') return
  void loadAnimation(name)
}
