import {
  getDisplayTheme,
  subscribeThemeChange,
  type DisplayTheme,
} from 'transition-theme-toggle'

interface PlayMessage {
  type: 'play'
  animation: string
  theme: DisplayTheme
}

interface StopMessage {
  type: 'stop'
  theme: DisplayTheme
}

interface SyncMessage {
  type: 'sync'
  theme: DisplayTheme
}

type FrameMessage = PlayMessage | StopMessage | SyncMessage

const frame = document.createElement('iframe')
frame.className = 'preview-frame'
frame.title = ''
frame.tabIndex = -1
frame.setAttribute('aria-hidden', 'true')
frame.src = `/preview/?theme=${getDisplayTheme()}`
document.body.appendChild(frame)

let frameReady = false
let activePreview: HTMLElement | null = null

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

function show(preview: HTMLElement, animation: string): void {
  if (activePreview === preview) return
  activePreview = preview
  positionFrame(preview)
  if (frameReady) frame.dataset.visible = ''
  send({ type: 'play', animation, theme: getDisplayTheme() })
}

function hide(preview: HTMLElement): void {
  if (activePreview !== preview) return
  activePreview = null
  delete frame.dataset.visible
  send({ type: 'stop', theme: getDisplayTheme() })
}

frame.addEventListener('load', () => {
  frameReady = true
  if (activePreview) {
    positionFrame(activePreview)
    frame.dataset.visible = ''
    send({
      type: 'play',
      animation: activePreview.dataset.preview ?? '',
      theme: getDisplayTheme(),
    })
    return
  }
  send({ type: 'sync', theme: getDisplayTheme() })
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
  if (!activePreview) send({ type: 'sync', theme: getDisplayTheme() })
})
