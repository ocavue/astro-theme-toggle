export interface ClickPoint {
  clientX: number
  clientY: number
}

/**
 * Returns the pointer position of a click. Returns the center of the target
 * when the keyboard triggered the click.
 */
export function getClickPoint(event: MouseEvent): ClickPoint {
  const target = event.currentTarget
  if (event.detail === 0 && target instanceof Element) {
    const rect = target.getBoundingClientRect()
    return {
      clientX: rect.left + rect.width / 2,
      clientY: rect.top + rect.height / 2,
    }
  }
  return { clientX: event.clientX, clientY: event.clientY }
}
