import {
  getAnimationName,
  isAnimationName,
  preloadAnimation,
  type AnimationInput,
} from '../animations/registry.ts'
import type { TransitionAnimation } from '../animations/types.ts'
import { applyTheme, watchTheme } from '../theme.ts'
import { handleToggleClick } from '../toggle.ts'

export const TAG_NAME = 'transition-theme-toggle'

/**
 * The `<transition-theme-toggle>` element. Its `animation` attribute holds the name
 * of a built-in animation.
 */
export interface ThemeToggleElement extends HTMLElement {
  /**
   * Your own animation. It has priority over the `animation` attribute.
   */
  customAnimation?: TransitionAnimation | null
}

function defineElement(): CustomElementConstructor {
  return class extends HTMLElement implements ThemeToggleElement {
    #customAnimation: TransitionAnimation | null = null
    private controller: AbortController | undefined

    constructor() {
      super()
      if (Object.hasOwn(this, 'customAnimation')) {
        const { customAnimation } = this
        delete (this as ThemeToggleElement).customAnimation
        this.customAnimation = customAnimation
      }
    }

    get customAnimation(): TransitionAnimation | null {
      return this.#customAnimation
    }

    set customAnimation(value: TransitionAnimation | null | undefined) {
      this.#customAnimation = value ?? null
    }

    connectedCallback() {
      if (!this.hasAttribute('tabindex')) {
        this.setAttribute('tabindex', '0')
      }
      if (!this.hasAttribute('role')) {
        this.setAttribute('role', 'button')
      }

      const animationName = getAnimationName(this.getAnimation())
      if (animationName) {
        preloadAnimation(animationName)
      }

      this.controller = new AbortController()
      const { signal } = this.controller

      this.addEventListener(
        'click',
        (event) => {
          handleToggleClick(event, this.getAnimation())
        },
        { signal },
      )
      this.addEventListener(
        'keydown',
        (event) => {
          if (event.repeat) return
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            this.click()
          }
        },
        { signal },
      )
    }

    disconnectedCallback() {
      this.controller?.abort()
    }

    private getAnimation(): AnimationInput | undefined {
      if (this.customAnimation) {
        return this.customAnimation
      }
      const name = this.getAttribute('animation')
      return isAnimationName(name) ? name : undefined
    }
  }
}

/**
 * Defines the `<transition-theme-toggle>` custom element and keeps the page in
 * sync with the theme. Does nothing on the server, or when the element is
 * already defined.
 */
export function registerCustomElement(): void {
  if (typeof customElements === 'undefined') return
  if (customElements.get(TAG_NAME)) return
  applyTheme()
  watchTheme(applyTheme)
  customElements.define(TAG_NAME, defineElement())
}
