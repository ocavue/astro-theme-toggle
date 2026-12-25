import type { TransitionAnimationOptions } from '../animations/types.ts'

export function none({ update }: TransitionAnimationOptions): void {
  update()
}
