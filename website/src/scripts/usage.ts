import type { ThemeToggleElement } from 'transition-theme-toggle/web'

import {
  getSelectedAnimation,
  resolveAnimation,
  subscribeSelection,
} from './selection.ts'

function showSelectedCode(selected: string): void {
  for (const element of document.querySelectorAll<HTMLElement>(
    '[data-for-animation]',
  )) {
    element.hidden = element.dataset.forAnimation !== selected
  }

  for (const block of document.querySelectorAll('[data-code]')) {
    const lines = Array.from(block.querySelectorAll<HTMLElement>('.line'))
    const button = block.querySelector<HTMLElement>('[data-copy]')
    if (!button) continue
    button.dataset.copy = lines
      .filter((line) => !line.hidden)
      .map((line) => line.textContent)
      .join('\n')
  }
}

function updateLiveToggles(selected: string): void {
  const animation = resolveAnimation(selected)

  for (const toggle of document.querySelectorAll<ThemeToggleElement>(
    '[data-live-toggle]',
  )) {
    if (typeof animation === 'string') {
      toggle.customAnimation = null
      toggle.setAttribute('animation', animation)
    } else {
      toggle.customAnimation = animation
    }
  }
}

subscribeSelection(() => {
  const selected = getSelectedAnimation()
  showSelectedCode(selected)
  updateLiveToggles(selected)
})
