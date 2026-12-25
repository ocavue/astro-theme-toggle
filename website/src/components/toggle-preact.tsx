/** @jsxImportSource preact */

import { useEffect, useState } from 'preact/hooks'
import { ThemeIcon, ThemeToggle } from 'transition-theme-toggle/preact'

import {
  getSelectedAnimation,
  resolveAnimation,
  subscribeSelection,
} from '../scripts/selection.ts'

import { DEFAULT_ANIMATION } from './animations.ts'

export default function TogglePreact() {
  const [selected, setSelected] = useState(DEFAULT_ANIMATION)

  useEffect(() => {
    const update = () => setSelected(getSelectedAnimation())
    update()
    return subscribeSelection(update)
  }, [])

  return (
    <ThemeToggle
      class="live-toggle"
      aria-label="Toggle theme"
      animation={resolveAnimation(selected)}
    >
      <ThemeIcon stroke-width="1.75" />
    </ThemeToggle>
  )
}
