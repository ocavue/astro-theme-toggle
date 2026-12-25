import {
  getDisplayTheme,
  subscribeThemeChange,
  type DisplayTheme,
} from 'transition-theme-toggle'

interface PlayMessage {
  type: 'play'
  id: number
  animation: string
  theme: DisplayTheme
}

interface StartMessage {
  type: 'start'
  id: number
}

interface StopMessage {
  type: 'stop'
  theme: DisplayTheme
}

interface SyncMessage {
  type: 'sync'
  theme: DisplayTheme
}

interface ReadyMessage {
  type: 'ready'
  id: number
}

type FrameMessage = PlayMessage | StartMessage | StopMessage | SyncMessage

const frame = document.createElement('iframe')
frame.className = 'preview-frame'
frame.title = ''
frame.tabIndex = -1
frame.setAttribute('aria-hidden', 'true')
frame.dataset.state = 'hidden'
frame.src = `/preview/?theme=${getDisplayTheme()}`
document.body.appendChild(frame)

let frameReady = false
let activePreview: HTMLElement | null = null
let requestId = 0
let hideTimer: number | undefined

function send(message: FrameMessage): void {
  if (!frameReady) return
  frame.contentWindow?.postMessage(message, window.location.origin)
}

function positionFrame(preview: HTMLElement): void {
  const rect = preview.getBoundingClientRect()
  frame.style.left = `${rect.left}px`
  frame.style.top = `${rect.top}px`
  frame.style.width = `${rect.width}px`
  frame.style.height = `${rect.height}px`
}

function cancelHide(): void {
  if (hideTimer === undefined) return
  window.clearTimeout(hideTimer)
  hideTimer = undefined
}

function getFadeDuration(): number {
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue('--duration-fast')
    .trim()
  if (value.endsWith('ms')) return Number.parseFloat(value)
  if (value.endsWith('s')) return Number.parseFloat(value) * 1000
  return 120
}

function show(preview: HTMLElement, animation: string): void {
  if (activePreview === preview) return
  cancelHide()
  activePreview = preview
  positionFrame(preview)
  requestId += 1
  frame.dataset.state = 'preparing'
  send({
    type: 'play',
    id: requestId,
    animation,
    theme: getDisplayTheme(),
  })
}

function hide(preview: HTMLElement): void {
  if (activePreview !== preview) return
  activePreview = null
  requestId += 1
  cancelHide()

  if (frame.dataset.state !== 'visible') {
    frame.dataset.state = 'hidden'
    send({ type: 'stop', theme: getDisplayTheme() })
    return
  }

  frame.dataset.state = 'leaving'
  const duration = getFadeDuration()
  if (duration <= 0) {
    frame.dataset.state = 'hidden'
    send({ type: 'stop', theme: getDisplayTheme() })
    return
  }

  hideTimer = window.setTimeout(() => {
    hideTimer = undefined
    if (activePreview) return
    frame.dataset.state = 'hidden'
    send({ type: 'stop', theme: getDisplayTheme() })
  }, duration)
}

frame.addEventListener('load', () => {
  frameReady = true
  if (activePreview) {
    positionFrame(activePreview)
    requestId += 1
    frame.dataset.state = 'preparing'
    send({
      type: 'play',
      id: requestId,
      animation: activePreview.dataset.preview ?? '',
      theme: getDisplayTheme(),
    })
    return
  }
  frame.dataset.state = 'hidden'
  send({ type: 'sync', theme: getDisplayTheme() })
})

window.addEventListener('message', (event) => {
  if (event.source !== frame.contentWindow) return
  const message = event.data as ReadyMessage | undefined
  if (!message || message.type !== 'ready') return
  if (message.id !== requestId || !activePreview) return
  positionFrame(activePreview)
  frame.dataset.state = 'visible'
  send({ type: 'start', id: message.id })
})

for (const preview of document.querySelectorAll<HTMLElement>(
  '[data-preview]',
)) {
  const animation = preview.dataset.preview
  if (!animation) continue
  const tile = preview.closest<HTMLElement>('[data-animation-tile]') ?? preview

  const play = () => show(preview, animation)
  const maybeStop = () => {
    requestAnimationFrame(() => {
      if (!tile.matches(':hover') && !tile.matches(':focus-visible')) {
        hide(preview)
      }
    })
  }

  tile.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'touch') play()
  })
  tile.addEventListener('pointerleave', (event) => {
    if (event.pointerType !== 'touch') maybeStop()
  })
  tile.addEventListener('focusin', () => {
    if (tile.matches(':focus-visible')) play()
  })
  tile.addEventListener('focusout', maybeStop)
}

function reposition(): void {
  if (activePreview) positionFrame(activePreview)
}

window.addEventListener('scroll', reposition, { passive: true })
window.addEventListener('resize', reposition)

subscribeThemeChange(() => {
  if (!activePreview && frame.dataset.state === 'hidden') {
    send({ type: 'sync', theme: getDisplayTheme() })
  }
})
