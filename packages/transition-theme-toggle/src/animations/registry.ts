import { createTransitionAnimation } from './runner.ts'
import { isAnimationDefinition, type AnimationDefinition } from './spec.ts'
import type {
  AnimationTimingOptions,
  RevealAnimationOptions,
  SparkleAnimationOptions,
  TransitionAnimation,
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

const loaders: {
  [Name in ConfigurableAnimationName]: () => Promise<{
    default: AnimationDefinition<AnimationOptionsMap[Name]>
  }>
} & {
  [Name in PlainAnimationName]: () => Promise<{
    default: AnimationDefinition
  }>
} = {
  ripple: () => import('../presets/ripple.ts'),
  circle: () => import('../presets/circle.ts'),
  mosaic: () => import('../presets/mosaic.ts'),
  sweep: () => import('../presets/sweep.ts'),
  wipe: () => import('../presets/wipe.ts'),
  diagonal: () => import('../presets/diagonal.ts'),
  blur: () => import('../presets/blur.ts'),
  zoom: () => import('../presets/zoom.ts'),
  fade: () => import('../presets/fade.ts'),
  diamond: () => import('../presets/diamond.ts'),
  hexagon: () => import('../presets/hexagon.ts'),
  square: () => import('../presets/square.ts'),
  split: () => import('../presets/split.ts'),
  scanline: () => import('../presets/scanline.ts'),
  sparkle: () => import('../presets/sparkle.ts'),
  heart: () => import('../presets/heart.ts'),
  clock: () => import('../presets/clock.ts'),
  none: () => import('../presets/none.ts'),
}

/**
 * A built-in animation name, a built-in animation with its options, or your
 * own animation definition or function.
 */
export type AnimationInput =
  AnimationName | AnimationConfig | TransitionAnimation | AnimationDefinition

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
  if (!value?.includes('{')) return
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
 * Returns the function that plays the animation. Loads the code of a built-in
 * animation.
 *
 * @internal
 */
export async function loadAnimation(
  animation: AnimationInput,
): Promise<TransitionAnimation> {
  if (typeof animation === 'function') return animation
  if (isAnimationDefinition(animation)) {
    return createTransitionAnimation(animation)
  }
  const config = typeof animation === 'string' ? { name: animation } : animation
  let { name } = config
  if (!isAnimationName(name)) {
    console.warn(
      `[transition-theme-toggle] Unknown animation name "${String(name)}".`,
    )
    name = DEFAULT_ANIMATION
  }
  const module = await loaders[name]()
  const definition = module.default as AnimationDefinition<AnimationConfig>
  return createTransitionAnimation(definition, config)
}

/**
 * Returns the name of the built-in animation that the input selects. Returns
 * `undefined` for your own animation.
 *
 * @internal
 */
export function getAnimationName(
  animation: AnimationInput | null | undefined,
): AnimationName | undefined {
  if (animation == null) return DEFAULT_ANIMATION
  if (typeof animation === 'string') return animation
  if (typeof animation === 'object' && 'name' in animation) {
    return animation.name
  }
  return
}

/**
 * Downloads a built-in animation ahead of the first toggle.
 */
export function preloadAnimation(name: AnimationName): void {
  if (typeof window === 'undefined') return
  void loadAnimation(name)
}
