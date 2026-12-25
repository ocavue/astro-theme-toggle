import { createElement, type ReactElement, type SVGProps } from 'react'

import { themeIconHtml } from '../icon.ts'

export type ThemeIconProps = Omit<
  SVGProps<SVGSVGElement>,
  'children' | 'dangerouslySetInnerHTML'
>

/**
 * Renders an `<svg>` element that shows a sun in the light theme and a moon in
 * the dark theme.
 */
export function ThemeIcon(props: ThemeIconProps): ReactElement {
  return createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    viewBox: '0 0 24 24',
    width: '1em',
    height: '1em',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
    ...props,
    dangerouslySetInnerHTML: { __html: themeIconHtml },
  })
}
