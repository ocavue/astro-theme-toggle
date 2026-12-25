import {
  getAnimationName,
  parseAnimation,
  preloadAnimation,
  stringifyAnimation,
  type AnimationInput,
} from '../animations/registry.ts'
import { isAnimationDefinition } from '../animations/spec.ts'
import type { AnimationDefinition } from '../animations/spec.ts'
import type { TransitionAnimation } from '../animations/types.ts'
import { applyTheme, watchTheme } from '../theme.ts'
import { handleToggleClick } from '../toggle.ts'

export const TAG_NAME = 'transition-theme-toggle'

/**
 * The `<transition-theme-toggle>` element.
 */
export interface ThemeToggleElement extends HTMLElement {
  /**
   * The name of a built-in animation, a built-in animation with its options,
   * or your own animation function. The `animation` attribute holds a name,
   * or the options as JSON.
   */
  animation: AnimationInput | null
}

function defineElement(): CustomElementConstructor {
  return class extends HTMLElement implements ThemeToggleElement {
    #animationFunction: TransitionAnimation | AnimationDefinition | null = null
    private controller: AbortController | undefined

    constructor() {
      super()
      if (Object.hasOwn(this, 'animation')) {
        const { animation } = this
        delete (this as Partial<ThemeToggleElement>).animation
        this.animation = animation
      }
    }

    get animation(): AnimationInput | null {
      if (this.#animationFunction) {
        return this.#animationFunction
      }
      return parseAnimation(this.getAttribute('animation')) ?? null
    }

    set animation(value: AnimationInput | null | undefined) {
      if (typeof value === 'function' || isAnimationDefinition(value)) {
        this.#animationFunction = value
        return
      }
      this.#animationFunction = null
      if (value == null) {
        this.removeAttribute('animation')
      } else {
        this.setAttribute('animation', stringifyAnimation(value))
      }
    }

    connectedCallback() {
      if (!this.hasAttribute('tabindex')) {
        this.setAttribute('tabindex', '0')
      }
      if (!this.hasAttribute('role')) {
        this.setAttribute('role', 'button')
      }

      const animationName = getAnimationName(this.animation)
      if (animationName) {
        preloadAnimation(animationName)
      }

      this.controller = new AbortController()
      const { signal } = this.controller

      this.addEventListener(
        'click',
        (event) => {
          handleToggleClick(event, this.animation)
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
