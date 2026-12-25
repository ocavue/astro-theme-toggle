import {
  registerCustomElement,
  type ThemeToggleElement,
} from 'transition-theme-toggle/web'

import { customAnimations } from '../animations/index.ts'

import {
  getSelectedAnimation,
  selectAnimation,
  subscribeSelection,
} from './selection.ts'

const PRESSED_MS = 160

const tiles = Array.from(
  document.querySelectorAll<ThemeToggleElement>('[data-animation-tile]'),
)

function isTyping(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
  )
}

function handleHotkey(event: KeyboardEvent): void {
  if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return
  if (isTyping(event.target)) return

  const element = document.querySelector<HTMLElement>(
    `[data-hotkey="${CSS.escape(event.key)}"]`,
  )
  if (!element) return

  element.dataset.pressed = ''
  window.setTimeout(() => delete element.dataset.pressed, PRESSED_MS)
  element.click()
}

function markSelectedTile(): void {
  const selected = getSelectedAnimation()
  for (const tile of tiles) {
    const current = tile.dataset.animationTile === selected
    tile.setAttribute('aria-current', String(current))
  }
}

registerCustomElement()

for (const tile of tiles) {
  const name = tile.dataset.animationTile ?? ''
  tile.customAnimation = customAnimations[name]
  tile.addEventListener('click', () => selectAnimation(name))
}

subscribeSelection(markSelectedTile)
document.addEventListener('keydown', handleHotkey)
