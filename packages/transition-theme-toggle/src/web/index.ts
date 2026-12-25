import type { ThemeToggleElement } from './custom-element.ts'

export {
  registerCustomElement,
  type ThemeToggleElement,
} from './custom-element.ts'

declare global {
  interface HTMLElementTagNameMap {
    'transition-theme-toggle': ThemeToggleElement
  }
}
