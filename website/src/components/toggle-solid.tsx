/** @jsxImportSource @solidjs/web */

import { ThemeToggle, useDisplayTheme } from 'transition-theme-toggle/solid'

export default function ToggleSolid() {
  const displayTheme = useDisplayTheme()

  return (
    <ThemeToggle class="live-toggle live-toggle-text">
      {displayTheme()}
    </ThemeToggle>
  )
}
