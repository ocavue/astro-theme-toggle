import type {
  AnimationGeometry,
  AnimationLayerSpec,
} from 'transition-theme-toggle'

import { previewAnimations } from '../animations/previews.ts'

function getGeometry(preview: HTMLElement): AnimationGeometry {
  const { width, height, left, top } = preview.getBoundingClientRect()
  const toggle = preview.querySelector('.toggle')?.getBoundingClientRect()
  return {
    width,
    height,
    x: toggle ? toggle.left + toggle.width / 2 - left : width / 2,
    y: toggle ? toggle.top + toggle.height / 2 - top : height / 2,
  }
}

function animateLayer(
  element: HTMLElement,
  layer: AnimationLayerSpec | undefined,
): Animation[] {
  if (!layer) return []
  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches
  const { keyframes, ...timing } = layer
  const animation = element.animate(keyframes, {
    ...timing,
    ...(reducedMotion ? { duration: 0 } : {}),
    fill: 'both',
  })
  return [animation]
}

for (const preview of document.querySelectorAll<HTMLElement>(
  '[data-preview]',
)) {
  const definition = previewAnimations[preview.dataset.preview ?? '']
  const oldLayer = preview.querySelector<HTMLElement>('.old')
  const nextLayer = preview.querySelector<HTMLElement>('.next')
  if (!definition || !oldLayer || !nextLayer) continue

  const tile = preview.closest<HTMLElement>('[data-animation-tile]') ?? preview
  let animations: Animation[] | undefined

  const play = () => {
    if (animations) return
    preview.dataset.playing = ''
    const spec = definition.createSpec(getGeometry(preview))
    animations = [
      ...animateLayer(oldLayer, spec.old),
      ...animateLayer(nextLayer, spec.new),
    ]
  }

  const stop = () => {
    if (!animations) return
    for (const animation of animations) animation.cancel()
    animations = undefined
    delete preview.dataset.playing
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
