import type { AnimationInput } from 'transition-theme-toggle'

import { customAnimations } from '../animations/index.ts'
import { ANIMATIONS, DEFAULT_ANIMATION } from '../components/animations.ts'

const SELECT_EVENT = 'site:animation-select'

export function getSelectedAnimation(): string {
  return document.documentElement.dataset.animation ?? DEFAULT_ANIMATION
}

export function selectAnimation(name: string): void {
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
