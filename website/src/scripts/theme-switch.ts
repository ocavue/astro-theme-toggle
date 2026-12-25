import {
  getDisplayTheme,
  getTheme,
  setTheme,
  subscribeThemeChange,
  type DisplayTheme,
  type Theme,
} from 'transition-theme-toggle'
import { ripple } from 'transition-theme-toggle/presets/ripple'

import { getClickPoint } from './click-point.ts'
import { trackIndicator } from './segmented.ts'

function resolveDisplayTheme(theme: Theme): DisplayTheme {
  if (theme !== 'system') return theme
  const dark = window.matchMedia('(prefers-color-scheme: dark)').matches
  return dark ? 'dark' : 'light'
}

function selectTheme(theme: Theme, event: MouseEvent): void {
  const update = () => setTheme(theme)
  if (resolveDisplayTheme(theme) === getDisplayTheme()) {
    update()
  } else {
    void ripple({ update, ...getClickPoint(event) })
  }
}

function setupThemeSwitch(container: HTMLElement): void {
  const options =
    container.querySelectorAll<HTMLButtonElement>('[data-theme-value]')

  const render = () => {
    const theme = getTheme()
    for (const option of options) {
      const pressed = option.dataset.themeValue === theme
      option.setAttribute('aria-pressed', String(pressed))
    }
  }

  for (const option of options) {
    option.addEventListener('click', (event) => {
      selectTheme(option.dataset.themeValue as Theme, event)
    })
  }

  render()
  const moveIndicator = trackIndicator(container, () => {
    return container.querySelector<HTMLElement>('[aria-pressed="true"]')
  })
  subscribeThemeChange(() => {
    render()
    moveIndicator()
  })
}

for (const container of document.querySelectorAll<HTMLElement>(
  '[data-theme-switch]',
)) {
  setupThemeSwitch(container)
}
