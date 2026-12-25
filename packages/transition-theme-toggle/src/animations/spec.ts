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
 * An animation that is described as data.
 */
export interface AnimationDefinition<Options = never> {
  createSpec(geometry: AnimationGeometry, config?: Options): AnimationSpec
}

/**
 * @internal
 */
export function isAnimationDefinition(
  value: unknown,
): value is AnimationDefinition {
  return typeof value === 'object' && value !== null && 'createSpec' in value
}
