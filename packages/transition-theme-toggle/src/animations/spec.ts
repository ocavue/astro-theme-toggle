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
}
