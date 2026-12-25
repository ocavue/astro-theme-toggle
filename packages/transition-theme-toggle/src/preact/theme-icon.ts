import { h, type JSX } from 'preact'

import { themeIconAttributes, themeIconHtml } from '../icon.ts'

export type ThemeIconProps = Omit<
  JSX.IntrinsicElements['svg'],
  'children' | 'dangerouslySetInnerHTML'
>

/**
 * Renders an `<svg>` element that shows a sun in the light theme and a moon in
 * the dark theme.
 */
export function ThemeIcon(props: ThemeIconProps): JSX.Element {
  return h('svg', {
    ...themeIconAttributes,
    ...props,
    dangerouslySetInnerHTML: { __html: themeIconHtml },
  })
}
