import type {
  AnimationTimingOptions,
  TransitionAnimationOptions,
} from '../animations/types.ts'
import { startPlainViewTransition } from '../animations/view-transition.ts'

export default async function blur(
  { update }: TransitionAnimationOptions,
  config?: AnimationTimingOptions,
): Promise<void> {
  if (!(await startPlainViewTransition(update))) return

  const options = {
    duration: config?.duration ?? 400,
    easing: config?.easing ?? 'ease-in-out',
  }

  document.documentElement.animate(
    { filter: ['blur(0)', 'blur(12px)'] },
    { ...options, pseudoElement: '::view-transition-old(root)' },
  )
  document.documentElement.animate(
    { opacity: [0, 1], filter: ['blur(12px)', 'blur(0)'] },
    { ...options, pseudoElement: '::view-transition-new(root)' },
  )
}
