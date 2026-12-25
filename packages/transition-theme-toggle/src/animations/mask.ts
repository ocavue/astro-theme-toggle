/**
 * Returns a `mask-image` value for an SVG document.
 *
 * @internal
 */
export function createSvgMask(svg: string): string {
  return `url('data:image/svg+xml,${encodeURIComponent(svg)}')`
}

/**
 * Returns a keyframe that draws a square mask of the given size, centered on
 * the given point.
 *
 * @internal
 */
export function getMaskKeyframe(
  maskImage: string,
  x: number,
  y: number,
  size: number,
): Keyframe {
  return {
    maskImage,
    maskRepeat: 'no-repeat',
    maskSize: `${size}px`,
    maskPosition: `${x - size / 2}px ${y - size / 2}px`,
  }
}
