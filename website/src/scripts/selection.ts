import type { AnimationInput } from 'transition-theme-toggle'

import { customAnimations } from '../animations/index.ts'
import { ANIMATIONS, DEFAULT_ANIMATION } from '../components/animations.ts'

const SELECT_EVENT = 'site:animation-select'
const SEARCH_PARAM = 'animation'

function readSearchParam(): string | undefined {
  const name = new URLSearchParams(window.location.search).get(SEARCH_PARAM)
  return ANIMATIONS.find((animation) => animation.name === name)?.name
}

function writeSearchParam(name: string): void {
  const url = new URL(window.location.href)
  url.searchParams.set(SEARCH_PARAM, name)
  window.history.replaceState(window.history.state, '', url)
}

if (typeof window !== 'undefined') {
  const name = readSearchParam()
  if (name) {
    document.documentElement.dataset.animation = name
  }
}

export function getSelectedAnimation(): string {
  return document.documentElement.dataset.animation ?? DEFAULT_ANIMATION
}

export function selectAnimation(name: string): void {
  writeSearchParam(name)
  if (name === getSelectedAnimation()) return
  document.documentElement.dataset.animation = name
  document.dispatchEvent(new Event(SELECT_EVENT))
}

export function subscribeSelection(callback: () => void): () => void {
  const controller = new AbortController()
  document.addEventListener(SELECT_EVENT, callback, {
    signal: controller.signal,
  })
  return () => controller.abort()
}

export function resolveAnimation(name: string): AnimationInput | undefined {
  const preset = ANIMATIONS.find((animation) => animation.name === name)?.preset
  return preset ?? customAnimations[name]
}
