---
'transition-theme-toggle': minor
---

The `animation` option accepts an `AnimationDefinition`: an object whose `createSpec()` method returns the keyframes of the old and new theme layers. The modules under `transition-theme-toggle/presets/*` now export such definitions instead of functions.
