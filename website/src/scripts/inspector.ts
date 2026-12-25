import { getTheme, subscribeThemeChange } from 'transition-theme-toggle'

const readouts = document.querySelectorAll('[data-theme-readout]')

function render(): void {
  const text = JSON.stringify(getTheme())
  for (const readout of readouts) {
    readout.textContent = text
  }
}

subscribeThemeChange(render)
render()
