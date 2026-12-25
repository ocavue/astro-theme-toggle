const COPIED_MS = 1600

const timers = new WeakMap<HTMLElement, number>()

async function copy(button: HTMLElement): Promise<void> {
  try {
    await navigator.clipboard.writeText(button.dataset.copy ?? '')
  } catch {
    return
  }

  const status = button.querySelector('[data-copy-status]')
  button.dataset.copied = ''
  if (status) status.textContent = 'Copied'

  window.clearTimeout(timers.get(button))
  timers.set(
    button,
    window.setTimeout(() => {
      delete button.dataset.copied
      if (status) status.textContent = ''
    }, COPIED_MS),
  )
}

for (const button of document.querySelectorAll<HTMLElement>('[data-copy]')) {
  button.addEventListener('click', () => void copy(button))
}
