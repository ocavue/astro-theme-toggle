import { Moon, Sun } from 'lucide-react'
import { ThemeToggle } from 'transition-theme-toggle/react'

export default function ToggleReact() {
  return (
    <ThemeToggle className="live-toggle" aria-label="Toggle theme">
      <Moon className="icon-moon" />
      <Sun className="icon-sun" />
    </ThemeToggle>
  )
}
