import { dynamic, type JSX } from '@solidjs/web'
import { createComponent } from 'solid-js'

import { themeScript } from '../inline-script.gen.ts'

const Script = /* @__PURE__ */ dynamic(() => 'script' as const, {
  static: true,
})

export type ThemeScriptProps = Pick<
  JSX.ScriptHTMLAttributes<HTMLScriptElement>,
  'nonce'
>

/**
 * Renders an inline `<script>` that applies the theme before the page paints.
 * Put it in the `<head>` of a server-rendered page.
 */
export function ThemeScript(props: ThemeScriptProps): JSX.Element {
  return createComponent(Script, {
    get nonce() {
      return props.nonce
    },
    innerHTML: themeScript,
  })
}
