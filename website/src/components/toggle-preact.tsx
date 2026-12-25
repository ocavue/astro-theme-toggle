/** @jsxImportSource preact */

import { useEffect, useState } from 'preact/hooks'
import { ThemeToggle, useDisplayTheme } from 'transition-theme-toggle/preact'

import {
  getSelectedAnimation,
  resolveAnimation,
  subscribeSelection,
} from '../scripts/selection.ts'

import { DEFAULT_ANIMATION } from './animations.ts'
import { icons } from './icons.ts'

export default function TogglePreact() {
  const displayTheme = useDisplayTheme()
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
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.75"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
        dangerouslySetInnerHTML={{
          __html: displayTheme === 'dark' ? icons.moon : icons.sun,
        }}
      />
    </ThemeToggle>
  )
}
