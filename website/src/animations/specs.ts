import type { AnimationGeometry, AnimationSpec } from 'transition-theme-toggle'
import { getPresetSpec } from 'transition-theme-toggle/internal'

import { glitch } from './glitch.ts'
import { getSpec as shigureUi } from './shigure-ui.ts'

type SpecFactory = (geometry: AnimationGeometry) => AnimationSpec

const customSpecs: Record<string, SpecFactory> = {
  glitch: (geometry) => glitch.createSpec(geometry),
  'shigure-ui': shigureUi,
}

export function getPreviewSpec(
  name: string,
  geometry: AnimationGeometry,
): AnimationSpec {
  return customSpecs[name]?.(geometry) ?? getPresetSpec(name, geometry) ?? {}
}
