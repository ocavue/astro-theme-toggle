import type { TransitionAnimationOptions } from '../animations/types.ts'

export default function none({ update }: TransitionAnimationOptions): void {
  update()
}
