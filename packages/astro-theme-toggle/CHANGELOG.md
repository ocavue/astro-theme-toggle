# Changelog

## 0.9.1

### Patch Changes

- Updated dependencies [5c56e76]
- Updated dependencies [be30ac1]
  - transition-theme-toggle@0.2.0

## 0.9.0

### Minor Changes

- e9ba52b: Add transition animations and a system theme preference.
  
  - `Toggle` has an `animation` prop: `"ripple"`, `"circle"`, `"mosaic"`, `"sweep"`, `"wipe"`, `"diagonal"`, `"blur"`, `"zoom"`, `"fade"`, `"diamond"`, `"hexagon"`, `"square"`, `"split"`, `"scanline"`, `"sparkle"`, `"heart"`, `"clock"`, or `"none"`. It also takes an object with a `name` and options, for example `{ name: 'circle', reverse: true }`.
  - The theme follows the system theme until the user picks one, and stays in sync across tabs.
  - `ThemeToggle` renders a `<button>` element with your own content. `ThemeIcon` renders the sun and moon icon.
  
  Breaking changes:
  
  - `Toggle` renders a `<button>` element with the `astro-theme-toggle` class. The `<astro-theme-toggle>` custom element is removed.
  - The `astro-theme-toggle/client` and `astro-theme-toggle/components` entries are removed. Import everything from `astro-theme-toggle`.
  - `getTheme()` can return `"system"`. Use `getDisplayTheme()` for the theme that the page shows.
  - The `window.astroThemeToggle` global is removed.

### Patch Changes

- Updated dependencies [e9ba52b]
  - transition-theme-toggle@0.1.0

## 0.8.2

_2026-08-19_


### Bug Fixes

* use explicit file extensions in import paths ([#57](https://github.com/ocavue/astro-theme-toggle/issues/57)) ([350604e](https://github.com/ocavue/astro-theme-toggle/commit/350604ef4f482797f63047aaa5701b00f55ce81d))

## 0.8.1

_2026-05-12_


### Bug Fixes

* update dependencies ([#46](https://github.com/ocavue/astro-theme-toggle/issues/46)) ([519895f](https://github.com/ocavue/astro-theme-toggle/commit/519895f180703489aae7ced8316a80b28410c41d))

## 0.8.0

_2025-11-06_


### Features

* add new exports /client and /components ([#32](https://github.com/ocavue/astro-theme-toggle/issues/32)) ([2853216](https://github.com/ocavue/astro-theme-toggle/commit/2853216c45a61b5319c425cecf2d8754b667ed2b))

## 0.7.0

_2025-09-18_


### Features

* update minimal astro version to v5 ([#29](https://github.com/ocavue/astro-theme-toggle/issues/29)) ([b291931](https://github.com/ocavue/astro-theme-toggle/commit/b291931c7dbde6516d8a9bb6274dd81f94191f34))

## 0.6.1

_2025-06-12_


### Bug Fixes

* enhance keyboard accessibility ([#25](https://github.com/ocavue/astro-theme-toggle/issues/25)) ([59df2e6](https://github.com/ocavue/astro-theme-toggle/commit/59df2e61ff42fa5c13e5317d7c39a41d9ea3ea4b))

## 0.6.0

_2025-03-19_


### Features

* add custom element &lt;astro-theme-toggle&gt; ([#22](https://github.com/ocavue/astro-theme-toggle/issues/22)) ([bd9cab1](https://github.com/ocavue/astro-theme-toggle/commit/bd9cab1d4fa4a2ea7f8aa144d84035831c0a4f28))

## 0.5.1

_2025-01-25_


### Bug Fixes

* save current theme to handle system theme change ([#20](https://github.com/ocavue/astro-theme-toggle/issues/20)) ([a9a90d4](https://github.com/ocavue/astro-theme-toggle/commit/a9a90d49e9a3c9483ef20a9196079c25b4c47852))

## 0.5.0

_2025-01-16_


### Features

* add `Toggle` component with default icons ([#17](https://github.com/ocavue/astro-theme-toggle/issues/17)) ([72dc1bf](https://github.com/ocavue/astro-theme-toggle/commit/72dc1bff567c315ae859c24cf429d468ff524e96))

## 0.4.0

_2025-01-16_


### Features

* set data-theme attribute ([#15](https://github.com/ocavue/astro-theme-toggle/issues/15)) ([c5e69b8](https://github.com/ocavue/astro-theme-toggle/commit/c5e69b8ad5bb2c5cbb8629ed5e00d96f0e5b91d2))

## 0.3.5

_2024-10-08_


### Bug Fixes

* support Astro's built-in view transitions ([#13](https://github.com/ocavue/astro-theme-toggle/issues/13)) ([bdc0ef0](https://github.com/ocavue/astro-theme-toggle/commit/bdc0ef0896e7b6afcc324f76e534bee8d5629d15))

## 0.3.4

_2024-09-22_


### Bug Fixes

* correct docs ([#9](https://github.com/ocavue/astro-theme-toggle/issues/9)) ([2e7bb56](https://github.com/ocavue/astro-theme-toggle/commit/2e7bb56e4ecf13d7704d61c2d2e944aa6f127f08))

## 0.3.3

_2024-09-14_


### Bug Fixes

* fix Illegal invocation ([a1f298d](https://github.com/ocavue/astro-theme-toggle/commit/a1f298d431f9106182adf1bf1a3220f4fbea39b2))

## 0.3.2

_2024-09-14_


### Bug Fixes

* fix typescript error about startViewTransition ([91774de](https://github.com/ocavue/astro-theme-toggle/commit/91774def1d4a6d08ecf22c423af8edcf3448ff7d))

## 0.3.1

_2024-09-12_


### Bug Fixes

* fix unknown themeToggle typescript error ([f88cf94](https://github.com/ocavue/astro-theme-toggle/commit/f88cf94164baef144bbc1505177e10107ebf98b8))

## 0.3.0

_2024-09-12_


### Features

* export theme getter and setter ([f438cf7](https://github.com/ocavue/astro-theme-toggle/commit/f438cf751b59414903932694a87620f56c305d4c))

## 0.2.1

_2024-09-12_


### Bug Fixes

* fix error "window is not defined" ([4c2da4c](https://github.com/ocavue/astro-theme-toggle/commit/4c2da4c19d64c25f4c1409d1a7ad24cf9570e3bb))

## 0.2.0

_2024-09-12_


### Features

* add first implementation ([4e6b439](https://github.com/ocavue/astro-theme-toggle/commit/4e6b439caa8c5031e0d51029bdec9143a25d2b4b))


### Bug Fixes

* fix typecheck ([7578503](https://github.com/ocavue/astro-theme-toggle/commit/7578503404d4021b0da989d1bd36350a9f6f97b7))


### Miscellaneous Chores

* trigger release ([3f2183b](https://github.com/ocavue/astro-theme-toggle/commit/3f2183babdbd59a139da7b00a2f0680043a6cabe))
