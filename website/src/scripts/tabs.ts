import { trackIndicator } from './segmented.ts'

const KEY_STEPS: Partial<Record<string, number>> = {
  ArrowRight: 1,
  ArrowLeft: -1,
}

function setupTabs(tablist: HTMLElement): void {
  const tabs = Array.from(tablist.querySelectorAll<HTMLElement>('[role="tab"]'))

  const getSelected = () => {
    return tablist.querySelector<HTMLElement>('[aria-selected="true"]')
  }
  const moveIndicator = trackIndicator(tablist, getSelected)

  const select = (selected: HTMLElement) => {
    for (const tab of tabs) {
      const active = tab === selected
      const panelId = tab.getAttribute('aria-controls') ?? ''
      tab.setAttribute('aria-selected', String(active))
      tab.tabIndex = active ? 0 : -1
      document.getElementById(panelId)?.toggleAttribute('data-active', active)
    }
    moveIndicator()
    selected.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }

  const getTargetIndex = (key: string, index: number): number | undefined => {
    if (key === 'Home') return 0
    if (key === 'End') return tabs.length - 1
    const step = KEY_STEPS[key]
    if (step === undefined) return undefined
    return (index + step + tabs.length) % tabs.length
  }

  for (const [index, tab] of tabs.entries()) {
    tab.addEventListener('click', () => select(tab))
    tab.addEventListener('keydown', (event) => {
      const target = tabs[getTargetIndex(event.key, index) ?? -1]
      if (!target) return
      event.preventDefault()
      select(target)
      target.focus()
    })
  }
}

for (const tablist of document.querySelectorAll<HTMLElement>('[data-tabs]')) {
  setupTabs(tablist)
}
