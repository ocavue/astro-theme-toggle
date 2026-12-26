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
  AnimationTimingOptions,
  RevealAnimationOptions,
  SparkleAnimationOptions,
  TransitionAnimation,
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
