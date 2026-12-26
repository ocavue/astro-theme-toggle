/**
 * The size of the area that an animation covers, and the point where the
 * animation starts. All values are in pixels.
 */
export interface AnimationGeometry {
  width: number
  height: number
  x: number
  y: number
}

/**
 * The keyframes and the timing of one layer, as
 * [`Element.animate()`](https://developer.mozilla.org/en-US/docs/Web/API/Element/animate)
 * takes them.
 */
export interface AnimationLayerSpec {
  keyframes: Keyframe[] | PropertyIndexedKeyframes
  duration: number
  easing?: string
  direction?: PlaybackDirection
}

/**
 * The animations of the old theme layer and the new theme layer. Without a
 * layer, the theme changes at once.
 */
export interface AnimationSpec {
  old?: AnimationLayerSpec
  new?: AnimationLayerSpec
}

/**
 * A function that returns the animations of the theme change. Write your own
 * to use an animation that is not built in.
 */
export type TransitionAnimation = (geometry: AnimationGeometry) => AnimationSpec

/**
 * The options of a built-in animation that has a duration.
 */
export interface AnimationTimingOptions {
  /**
   * The duration of the animation in milliseconds.
   */
  duration?: number

  /**
   * The [easing function](https://developer.mozilla.org/en-US/docs/Web/CSS/easing-function)
   * of the animation.
   */
  easing?: string
}

/**
 * The options of a built-in animation that reveals the new theme with a
 * shape.
 */
export interface RevealAnimationOptions extends AnimationTimingOptions {
  /**
   * Plays the animation backward. The shape then closes over the old theme.
   *
   * @default false
   */
  reverse?: boolean
}

/**
 * The options of the `sparkle` animation.
 */
export interface SparkleAnimationOptions extends RevealAnimationOptions {
  /**
   * The point where the star starts: the center of the page, or the point
   * where the user triggered the toggle.
   *
   * @default "center"
   */
  origin?: 'center' | 'pointer'
}
