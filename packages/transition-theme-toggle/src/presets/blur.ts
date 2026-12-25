import type { TransitionAnimationOptions } from '../animations/types.ts'
import { startPlainViewTransition } from '../animations/view-transition.ts'

export async function blur({
  update,
}: TransitionAnimationOptions): Promise<void> {
  if (!(await startPlainViewTransition(update))) return

  const options = { duration: 400, easing: 'ease-in-out' }

  document.documentElement.animate(
    { filter: ['blur(0)', 'blur(12px)'] },
    { ...options, pseudoElement: '::view-transition-old(root)' },
  )
  document.documentElement.animate(
    { opacity: [0, 1], filter: ['blur(12px)', 'blur(0)'] },
    { ...options, pseudoElement: '::view-transition-new(root)' },
  )
}
