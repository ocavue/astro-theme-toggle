export { applyAnimationSpec } from './animations/apply.ts'
export {
  preloadAnimation,
  type AnimationConfig,
  type AnimationInput,
  type AnimationName,
} from './animations/registry.ts'
export type {
  AnimationGeometry,
  AnimationLayerSpec,
  AnimationSpec,
} from './animations/spec.ts'
export type {
  AnimationTimingOptions,
  RevealAnimationOptions,
  SparkleAnimationOptions,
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
export { handleToggleClick, setThemeAt, toggleThemeAt } from './toggle.ts'
