/** @jsxImportSource @solidjs/web */

import { createSignal, onSettled } from 'solid-js'
import { ThemeToggle, useDisplayTheme } from 'transition-theme-toggle/solid'

import {
  getSelectedAnimation,
  resolveAnimation,
  subscribeSelection,
} from '../scripts/selection.ts'

import { DEFAULT_ANIMATION } from './animations.ts'
import { icons } from './icons.ts'

export default function ToggleSolid() {
  const displayTheme = useDisplayTheme()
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
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.75"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
        innerHTML={displayTheme() === 'dark' ? icons.moon : icons.sun}
      />
    </ThemeToggle>
  )
}
