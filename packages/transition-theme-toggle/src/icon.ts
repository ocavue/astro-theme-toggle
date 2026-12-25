const LIGHT_CLASS = 'transition-theme-toggle-icon-light'
const DARK_CLASS = 'transition-theme-toggle-icon-dark'

const STYLE = `.${DARK_CLASS},.dark .${LIGHT_CLASS}{display:none}.dark .${DARK_CLASS}{display:inline}`

// https://github.com/lucide-icons/lucide/blob/1.0.0/icons/sun.svg
const SUN = `<g class="${LIGHT_CLASS}"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></g>`

// https://github.com/lucide-icons/lucide/blob/1.0.0/icons/moon.svg
const MOON = `<path class="${DARK_CLASS}" d="M12 3a6 6 0 0 0 9 9a9 9 0 1 1-9-9"/>`

/**
 * The content of the `<svg>` element that `ThemeIcon` renders.
 *
 * @internal
 */
export const themeIconHtml: string = `<style>${STYLE}</style>${SUN}${MOON}`

/**
 * The attributes of the `<svg>` element that `ThemeIcon` renders.
 *
 * @internal
 */
export const themeIconAttributes = {
  xmlns: 'http://www.w3.org/2000/svg',
  viewBox: '0 0 24 24',
  width: '1em',
  height: '1em',
  fill: 'none',
  stroke: 'currentColor',
  'stroke-width': '2',
  'stroke-linecap': 'round',
  'stroke-linejoin': 'round',
  'aria-hidden': 'true',
} as const
