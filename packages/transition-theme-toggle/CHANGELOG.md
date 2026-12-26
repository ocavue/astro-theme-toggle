# transition-theme-toggle

## 0.2.0

### Minor Changes

- be30ac1: A custom animation is now a function that returns keyframes: `TransitionAnimation` receives the page size and the trigger point, and returns an `AnimationSpec` for the old and new theme layers. It no longer receives `update`. The modules under `transition-theme-toggle/presets/*` export such functions.

### Patch Changes

- 5c56e76: The package now ships an agent skill at `skills/transition-theme-toggle/SKILL.md`. It tells an AI coding agent how to add the toggle to a project.

## 0.1.0

### Minor Changes

- e9ba52b: Initial release.
