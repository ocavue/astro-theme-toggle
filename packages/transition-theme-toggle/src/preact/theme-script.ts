import { h, type JSX } from 'preact'

import { themeScript } from '../inline-script.gen.ts'

export type ThemeScriptProps = Pick<JSX.IntrinsicElements['script'], 'nonce'>

/**
 * Renders an inline `<script>` that applies the theme before the page paints.
 * Put it in the `<head>` of a server-rendered page.
 */
export function ThemeScript({ nonce }: ThemeScriptProps): JSX.Element {
  return h('script', {
    nonce,
    dangerouslySetInnerHTML: { __html: themeScript },
  })
}
