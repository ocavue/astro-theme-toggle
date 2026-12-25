import {
  getAnimationName,
  parseAnimation,
  preloadAnimation,
  type AnimationConfig,
  type AnimationName,
} from '../animations/registry.ts'
import { applyTheme, watchTheme } from '../theme.ts'
import { handleToggleClick } from '../toggle.ts'

export { stringifyAnimation } from '../animations/registry.ts'
export { themeIconAttributes, themeIconHtml } from '../icon.ts'

const ATTRIBUTE = 'data-transition-theme-toggle'
const SELECTOR = '[data-transition-theme-toggle]'

function getToggleAnimation(
  toggle: Element,
): AnimationName | AnimationConfig | undefined {
  return parseAnimation(toggle.getAttribute(ATTRIBUTE))
}

/**
 * Makes every button that the Astro `ThemeToggle` renders toggle the theme on
 * click, and keeps the page in sync with the theme.
 *
 * @internal
 */
export function registerThemeToggles(): void {
  applyTheme()
  watchTheme(applyTheme)

  for (const toggle of document.querySelectorAll(SELECTOR)) {
    const animationName = getAnimationName(getToggleAnimation(toggle))
    if (animationName) {
      preloadAnimation(animationName)
    }
  }

  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || !(event.target instanceof Element)) return
    const toggle = event.target.closest(SELECTOR)
    if (!toggle) return
    const { clientX, clientY, detail } = event
    handleToggleClick(
      { clientX, clientY, detail, currentTarget: toggle },
      getToggleAnimation(toggle),
    )
  })
}
