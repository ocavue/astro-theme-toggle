import { dynamic, type JSX } from '@solidjs/web'
import { createComponent, merge } from 'solid-js'

import { themeIconAttributes, themeIconHtml } from '../icon.ts'

const Svg = /* @__PURE__ */ dynamic(() => 'svg' as const, {
  static: true,
})

export type ThemeIconProps = Omit<
  JSX.SvgSVGAttributes<SVGSVGElement>,
  'children' | 'innerHTML'
>

/**
 * Renders an `<svg>` element that shows a sun in the light theme and a moon in
 * the dark theme.
 */
export function ThemeIcon(props: ThemeIconProps): JSX.Element {
  return createComponent(
    Svg,
    merge(themeIconAttributes, props, { innerHTML: themeIconHtml }),
  )
}
