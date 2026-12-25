/** @jsxImportSource @solidjs/web */

import { ThemeToggle, useDisplayTheme } from 'transition-theme-toggle/solid'

import { icons } from './icons.ts'

export default function ToggleSolid() {
  const displayTheme = useDisplayTheme()

  return (
    <ThemeToggle class="live-toggle" aria-label="Toggle theme">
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
