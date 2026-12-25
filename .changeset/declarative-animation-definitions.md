---
'transition-theme-toggle': minor
---

Replace preset animation functions with declarative `AnimationDefinition` objects. Preset modules now default-export definitions with a `createSpec()` method, `setThemeAt` and `toggleThemeAt` accept custom definitions in addition to functions, and `AnimationDefinition`, `AnimationGeometry`, `AnimationLayerSpec`, and `AnimationSpec` types are exported from the package root.
