import type {
  AnimationLayerSpec,
  AnimationSpec,
} from 'transition-theme-toggle/internal'

import { getPreviewSpec } from '../animations/specs.ts'

interface PreviewState {
  animations: Animation[]
  playing: boolean
}

function getGeometry(
  preview: HTMLElement,
  oldLayer: HTMLElement,
): { width: number; height: number; x: number; y: number } {
  const rect = preview.getBoundingClientRect()
  const toggle = oldLayer.querySelector<HTMLElement>('.toggle')
  if (toggle) {
    const toggleRect = toggle.getBoundingClientRect()
    return {
      width: rect.width,
      height: rect.height,
      x: toggleRect.left + toggleRect.width / 2 - rect.left,
      y: toggleRect.top + toggleRect.height / 2 - rect.top,
    }
  }
  return {
    width: rect.width,
    height: rect.height,
    x: rect.width / 2,
    y: rect.height / 2,
  }
}

function startLayer(
  layer: AnimationLayerSpec | undefined,
  element: HTMLElement,
  animations: Animation[],
  reducedMotion: boolean,
): void {
  if (!layer) return
  const animation = element.animate(layer.keyframes, {
    duration: reducedMotion ? 0 : layer.duration,
    ...(layer.easing === undefined ? {} : { easing: layer.easing }),
    ...(layer.direction === undefined ? {} : { direction: layer.direction }),
    fill: 'both',
  })
  animations.push(animation)
}

for (const preview of document.querySelectorAll<HTMLElement>(
  '[data-preview]',
)) {
  const name = preview.dataset.preview
  const oldLayer = preview.querySelector<HTMLElement>('.old')
  const nextLayer = preview.querySelector<HTMLElement>('.next')
  if (!name || !oldLayer || !nextLayer) continue

  const tile = preview.closest<HTMLElement>('[data-animation-tile]') ?? preview
  const state: PreviewState = { animations: [], playing: false }

  const stop = () => {
    if (!state.playing) return
    state.playing = false
    for (const animation of state.animations) animation.cancel()
    state.animations = []
    delete preview.dataset.playing
  }

  const play = () => {
    if (state.playing) return
    state.playing = true
    preview.dataset.playing = ''
    const geometry = getGeometry(preview, oldLayer)
    const spec: AnimationSpec = getPreviewSpec(name, geometry)
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    startLayer(spec.old, oldLayer, state.animations, reducedMotion)
    startLayer(spec.new, nextLayer, state.animations, reducedMotion)
  }

  const maybeStop = () => {
    requestAnimationFrame(() => {
      if (!tile.matches(':hover') && !tile.matches(':focus-visible')) {
        stop()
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
