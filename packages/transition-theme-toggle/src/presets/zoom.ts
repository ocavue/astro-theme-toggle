import type {
  AnimationTimingOptions,
  TransitionAnimationOptions,
} from '../animations/types.ts'
import { startPlainViewTransition } from '../animations/view-transition.ts'

export default async function zoom(
  { update }: TransitionAnimationOptions,
  config?: AnimationTimingOptions,
): Promise<void> {
  if (!(await startPlainViewTransition(update))) return

  const options = {
    duration: config?.duration ?? 400,
    easing: config?.easing ?? 'ease-in-out',
  }

  document.documentElement.animate(
    { transform: ['scale(1)', 'scale(1.08)'] },
    { ...options, pseudoElement: '::view-transition-old(root)' },
  )
  document.documentElement.animate(
    { opacity: [0, 1], transform: ['scale(0.92)', 'scale(1)'] },
    { ...options, pseudoElement: '::view-transition-new(root)' },
  )
}
