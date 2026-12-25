import {
  getTheme,
  setThemeAt,
  subscribeThemeChange,
  type Theme,
} from 'transition-theme-toggle'

import { getClickPoint } from './click-point.ts'
import { trackIndicator } from './segmented.ts'
import { getSelectedAnimation, resolveAnimation } from './selection.ts'

function selectTheme(theme: Theme, event: MouseEvent): void {
  const { clientX, clientY } = getClickPoint(event)
  const animation = resolveAnimation(getSelectedAnimation())
  void setThemeAt(theme, clientX, clientY, animation)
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
