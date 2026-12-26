---
'transition-theme-toggle': minor
---

A custom animation is now a function that returns keyframes: `TransitionAnimation` receives the page size and the trigger point, and returns an `AnimationSpec` for the old and new theme layers. It no longer receives `update`. The modules under `transition-theme-toggle/presets/*` export such functions.
