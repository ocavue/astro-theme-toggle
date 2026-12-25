import { Moon, Sun } from 'lucide-react'
import { useSyncExternalStore } from 'react'
import { ThemeToggle } from 'transition-theme-toggle/react'

import {
  getSelectedAnimation,
  resolveAnimation,
  subscribeSelection,
} from '../scripts/selection.ts'

import { DEFAULT_ANIMATION } from './animations.ts'

export default function ToggleReact() {
  const selected = useSyncExternalStore(
    subscribeSelection,
    getSelectedAnimation,
    () => DEFAULT_ANIMATION,
  )

  return (
    <ThemeToggle
      className="live-toggle"
      aria-label="Toggle theme"
      animation={resolveAnimation(selected)}
    >
      <Moon className="icon-moon" strokeWidth={1.75} />
      <Sun className="icon-sun" strokeWidth={1.75} />
    </ThemeToggle>
  )
}
