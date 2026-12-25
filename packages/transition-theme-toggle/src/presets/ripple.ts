import { createRevealSpec } from '../animations/reveal.ts'
import type {
  AnimationDefinition,
  AnimationGeometry,
  AnimationSpec,
} from '../animations/spec.ts'
import type { RevealAnimationOptions } from '../animations/types.ts'

const gradientOffset = 0.7
const maskSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8"><defs><radialGradient id="toggle-theme-gradient"><stop offset="${gradientOffset}"/><stop offset="1" stop-opacity="0"/></radialGradient></defs><circle cx="4" cy="4" r="4" fill="url(#toggle-theme-gradient)"/></svg>`

function createMaskUrl(): string {
  return `data:image/svg+xml;base64,${window.btoa(maskSvg)}`
}

function createSpec(
  { width, height, x, y }: AnimationGeometry,
  config?: RevealAnimationOptions,
): AnimationSpec {
  const maskUrl = createMaskUrl()
  const maxRadius = Math.ceil(
    Math.hypot(Math.max(x, width - x), Math.max(y, height - y)) /
      gradientOffset,
  )

  return createRevealSpec(
    {
      maskImage: [`url('${maskUrl}')`, `url('${maskUrl}')`],
      maskRepeat: ['no-repeat', 'no-repeat'],
      maskPosition: [`${x}px ${y}px`, `${x - maxRadius}px ${y - maxRadius}px`],
      maskSize: ['0', `${2 * maxRadius}px`],
    },
    config?.duration ?? 500,
    config?.easing ?? 'ease-in',
    config?.reverse ?? false,
  )
}

const animation: AnimationDefinition<RevealAnimationOptions> = { createSpec }

export default animation
