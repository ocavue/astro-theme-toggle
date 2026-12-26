import type { AnimationLayerSpec, TransitionAnimation } from './types.ts'
import { startPlainViewTransition } from './view-transition.ts'

function animateLayer(
  layer: AnimationLayerSpec | undefined,
  pseudoElement: string,
): void {
  if (!layer) return
  const { keyframes, ...timing } = layer
  document.documentElement.animate(keyframes, { ...timing, pseudoElement })
}

/**
 * Changes the theme, and plays the animation on the page.
 *
 * @internal
 */
export async function playAnimation(
  animation: TransitionAnimation,
  update: () => void,
  clientX: number,
  clientY: number,
): Promise<void> {
  const spec = animation({
    width: window.innerWidth,
    height: window.innerHeight,
    x: clientX,
    y: clientY,
  })
  if (!spec.old && !spec.new) {
    update()
    return
  }

  if (!(await startPlainViewTransition(update))) return

  animateLayer(spec.old, '::view-transition-old(root)')
  animateLayer(spec.new, '::view-transition-new(root)')
}
