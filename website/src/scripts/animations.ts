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

const tiles = Array.from(
  document.querySelectorAll<ThemeToggleElement>('[data-animation-tile]'),
)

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
