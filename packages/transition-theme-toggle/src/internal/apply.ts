import type { AnimationLayerSpec, AnimationSpec } from '../animations/spec.ts'

function animateLayer(layer: AnimationLayerSpec, pseudoElement: string): void {
  document.documentElement.animate(layer.keyframes, {
    duration: layer.duration,
    ...(layer.easing === undefined ? {} : { easing: layer.easing }),
    ...(layer.direction === undefined ? {} : { direction: layer.direction }),
    fill: 'both',
    pseudoElement,
  })
}

export function applyAnimationSpec(spec: AnimationSpec): void {
  if (spec.old) animateLayer(spec.old, '::view-transition-old(root)')
  if (spec.new) animateLayer(spec.new, '::view-transition-new(root)')
}
