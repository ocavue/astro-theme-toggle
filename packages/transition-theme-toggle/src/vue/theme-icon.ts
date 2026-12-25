import { defineComponent, h } from 'vue'

import { themeIconAttributes, themeIconHtml } from '../icon.ts'

/**
 * Renders an `<svg>` element that shows a sun in the light theme and a moon in
 * the dark theme.
 */
export const ThemeIcon = /* @__PURE__ */ defineComponent({
  name: 'ThemeIcon',
  setup() {
    return () => h('svg', { ...themeIconAttributes, innerHTML: themeIconHtml })
  },
})
