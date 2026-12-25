/**
 * A function that changes the theme with a visual transition.
 */
export type TransitionAnimation = (
  options: TransitionAnimationOptions,
) => void | Promise<void>

export interface TransitionAnimationOptions {
  /**
   * Changes the theme. Call it exactly once, for example inside
   * [`document.startViewTransition()`](https://developer.mozilla.org/en-US/docs/Web/API/Document/startViewTransition).
   */
  update: () => void

  /**
   * The x-coordinate of the point where the user triggered the toggle.
   */
  clientX: number

  /**
   * The y-coordinate of the point where the user triggered the toggle.
   */
  clientY: number
}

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
