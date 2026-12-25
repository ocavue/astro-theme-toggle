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
