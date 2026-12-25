import {
  createElement,
  type ReactElement,
  type ScriptHTMLAttributes,
} from 'react'

import { themeScript } from '../inline-script.gen.ts'

export type ThemeScriptProps = Pick<
  ScriptHTMLAttributes<HTMLScriptElement>,
  'nonce'
>

/**
 * Renders an inline `<script>` that applies the theme before the page paints.
 * Put it in the `<head>` of a server-rendered page.
 */
export function ThemeScript({ nonce }: ThemeScriptProps): ReactElement {
  return createElement('script', {
    nonce,
    suppressHydrationWarning: true,
    dangerouslySetInnerHTML: { __html: themeScript },
  })
}
