import { defineComponent, h } from 'vue'

import { themeScript } from '../inline-script.gen.ts'

/**
 * Renders an inline `<script>` that applies the theme before the page paints.
 * Put it in the `<head>` of a server-rendered page.
 */
export const ThemeScript = /* @__PURE__ */ defineComponent({
  name: 'ThemeScript',
  props: {
    nonce: {
      type: String,
      default: undefined,
    },
  },
  setup(props) {
    return () => h('script', { nonce: props.nonce, innerHTML: themeScript })
  },
})
