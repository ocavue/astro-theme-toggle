import type {
  AnimationDefinition,
  AnimationLayerSpec,
  AnimationSpec,
} from './spec.ts'
import type { TransitionAnimation } from './types.ts'
import { startPlainViewTransition } from './view-transition.ts'

function animateLayer(
  layer: AnimationLayerSpec | undefined,
  pseudoElement: string,
): void {
  if (!layer) return
  const { keyframes, ...timing } = layer
  document.documentElement.animate(keyframes, { ...timing, fill: 'both', pseudoElement })
}

/**
 * Returns the function that plays an animation definition on the page.
 *
 * @internal
 */
export function createTransitionAnimation<Options>(
  definition: AnimationDefinition<Options>,
  config?: Options,
): TransitionAnimation {
  return async ({ update, clientX, clientY }) => {
    const spec: AnimationSpec = definition.createSpec(
      {
        width: window.innerWidth,
        height: window.innerHeight,
        x: clientX,
        y: clientY,
      },
      config,
    )
    if (!spec.old && !spec.new) {
      update()
      return
    }

    if (!(await startPlainViewTransition(update))) return

    animateLayer(spec.old, '::view-transition-old(root)')
    animateLayer(spec.new, '::view-transition-new(root)')
  }
}
