export interface AnimationGeometry {
  width: number
  height: number
  x: number
  y: number
}

export interface AnimationLayerSpec {
  keyframes: Keyframe[] | PropertyIndexedKeyframes
  duration: number
  easing?: string
  direction?: PlaybackDirection
}

export interface AnimationSpec {
  old?: AnimationLayerSpec
  new?: AnimationLayerSpec
  instant?: boolean
}

export interface AnimationDefinition<Options = never> {
  createSpec(geometry: AnimationGeometry, config?: Options): AnimationSpec
}

export function isAnimationDefinition(
  value: unknown,
): value is AnimationDefinition {
  return typeof value === 'object' && value !== null && 'createSpec' in value
}
