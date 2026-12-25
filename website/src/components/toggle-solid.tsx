/** @jsxImportSource @solidjs/web */

import { createSignal, onSettled } from 'solid-js'
import { ThemeIcon, ThemeToggle } from 'transition-theme-toggle/solid'

import {
  getSelectedAnimation,
  resolveAnimation,
  subscribeSelection,
} from '../scripts/selection.ts'

import { DEFAULT_ANIMATION } from './animations.ts'

export default function ToggleSolid() {
  const [selected, setSelected] = createSignal(DEFAULT_ANIMATION)

  onSettled(() => {
    const update = () => setSelected(() => getSelectedAnimation())
    update()
    return subscribeSelection(update)
  })

  return (
    <ThemeToggle
      class="live-toggle"
      aria-label="Toggle theme"
      animation={resolveAnimation(selected())}
    >
      <ThemeIcon stroke-width="1.75" />
    </ThemeToggle>
  )
}
