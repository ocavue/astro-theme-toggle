import {
  getPresetSpec,
  type AnimationGeometry,
  type AnimationSpec,
} from 'transition-theme-toggle/internal'

import { getSpec as glitch } from './glitch.ts'
import { getSpec as shigureUi } from './shigure-ui.ts'

type SpecFactory = (geometry: AnimationGeometry) => AnimationSpec

const customSpecs: Record<string, SpecFactory> = {
  glitch,
  'shigure-ui': shigureUi,
}

export function getPreviewSpec(
  name: string,
  geometry: AnimationGeometry,
): AnimationSpec {
  return customSpecs[name]?.(geometry) ?? getPresetSpec(name, geometry) ?? {}
}
