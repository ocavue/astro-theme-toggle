export {
  preloadAnimation,
  type AnimationInput,
  type AnimationName,
} from './animations/registry.ts'
export type {
  TransitionAnimation,
  TransitionAnimationOptions,
} from './animations/types.ts'
export {
  applyTheme,
  getDisplayTheme,
  getTheme,
  setTheme,
  subscribeThemeChange,
  toggleTheme,
  type DisplayTheme,
  type Theme,
} from './theme.ts'
export { themeScript, themeScriptHash } from './inline-script.gen.ts'
export { handleToggleClick, toggleThemeAt } from './toggle.ts'
