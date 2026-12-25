import type { AnimationGeometry, AnimationSpec } from './spec.ts'
import { getSpec as blur } from './specs/blur.ts'
import { getSpec as circle } from './specs/circle.ts'
import { getSpec as clock } from './specs/clock.ts'
import { getSpec as diagonal } from './specs/diagonal.ts'
import { getSpec as diamond } from './specs/diamond.ts'
import { getSpec as fade } from './specs/fade.ts'
import { getSpec as heart } from './specs/heart.ts'
import { getSpec as hexagon } from './specs/hexagon.ts'
import { getSpec as mosaic } from './specs/mosaic.ts'
import { getSpec as none } from './specs/none.ts'
import { getSpec as ripple } from './specs/ripple.ts'
import { getSpec as scanline } from './specs/scanline.ts'
import { getSpec as sparkle } from './specs/sparkle.ts'
import { getSpec as split } from './specs/split.ts'
import { getSpec as square } from './specs/square.ts'
import { getSpec as sweep } from './specs/sweep.ts'
import { getSpec as wipe } from './specs/wipe.ts'
import { getSpec as zoom } from './specs/zoom.ts'

type SpecFactory = (geometry: AnimationGeometry) => AnimationSpec

const specs: Record<string, SpecFactory> = {
  ripple,
  circle,
  mosaic,
  sweep,
  wipe,
  diagonal,
  blur: () => blur(),
  zoom: () => zoom(),
  fade: () => fade(),
  diamond,
  hexagon,
  square,
  split,
  scanline,
  sparkle,
  heart,
  clock,
  none: () => none(),
}

export function getPresetSpec(
  name: string,
  geometry: AnimationGeometry,
): AnimationSpec | undefined {
  return specs[name]?.(geometry)
}
