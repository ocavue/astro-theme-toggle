import type { TransitionAnimationOptions } from '../animations/types.ts'

export default function fade({ update }: TransitionAnimationOptions): void {
  if (typeof document.startViewTransition !== 'function') {
    update()
    return
  }
  document.startViewTransition(update)
}
