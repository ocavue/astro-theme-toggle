/**
 * Animates the shape that reveals the new theme. In reverse, the shape closes
 * over the old theme.
 *
 * @internal
 */
export function animateReveal(
  keyframes: Keyframe[] | PropertyIndexedKeyframes,
  duration: number,
  easing: string,
  reverse: boolean,
): void {
  if (!reverse) {
    document.documentElement.animate(keyframes, {
      duration,
      easing,
      pseudoElement: '::view-transition-new(root)',
    })
    return
  }

  const raised = Array.isArray(keyframes)
    ? keyframes.map((keyframe) => ({ ...keyframe, zIndex: 1 }))
    : { ...keyframes, zIndex: [1, 1] }

  document.documentElement.animate(raised, {
    duration,
    easing,
    direction: 'reverse',
    pseudoElement: '::view-transition-old(root)',
  })
}
