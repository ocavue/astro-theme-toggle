import { Moon, Sun } from 'lucide-react'
import { ThemeToggle } from 'transition-theme-toggle/react'

export default function ToggleReact() {
  return (
    <ThemeToggle className="live-toggle" aria-label="Toggle theme">
      <Moon className="icon-moon" strokeWidth={1.75} />
      <Sun className="icon-sun" strokeWidth={1.75} />
    </ThemeToggle>
  )
}
