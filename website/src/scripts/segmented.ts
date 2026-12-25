/**
 * Keeps the `[data-indicator]` child of a container under its active item.
 * Returns a function that moves the indicator after the active item changes.
 */
export function trackIndicator(
  container: HTMLElement,
  getActive: () => HTMLElement | null,
): () => void {
  const sync = () => {
    const active = getActive()
    if (!active) return
    container.style.setProperty('--indicator-x', `${active.offsetLeft}px`)
    container.style.setProperty('--indicator-width', `${active.offsetWidth}px`)
  }

  new ResizeObserver(sync).observe(container)
  void document.fonts.ready.then(sync)

  sync()
  void container.offsetWidth
  container.dataset.indicatorReady = ''

  return sync
}
