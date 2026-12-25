import {
  registerCustomElement,
  type ThemeToggleElement,
} from 'transition-theme-toggle/web'

import { scanline } from '../components/scanline.ts'

const PRESSED_MS = 160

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

registerCustomElement()

for (const element of document.querySelectorAll<ThemeToggleElement>(
  '[data-custom-animation]',
)) {
  element.customAnimation = scanline
}

document.addEventListener('keydown', handleHotkey)
