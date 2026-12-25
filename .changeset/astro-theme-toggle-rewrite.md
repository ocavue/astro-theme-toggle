---
'astro-theme-toggle': minor
---

Add transition animations and a system theme preference.

- `Toggle` has an `animation` prop: `"ripple"`, `"sparkle"`, `"mosaic"`, `"heart"`, `"clock"`, `"scanline"`, `"sweep"`, `"circle"`, `"diamond"`, `"hexagon"`, `"square"`, `"diagonal"`, `"wipe"`, `"split"`, `"blur"`, `"zoom"`, `"fade"`, or `"none"`. It also takes an object with a `name` and options, for example `{ name: 'circle', reverse: true }`.
- The theme follows the system theme until the user picks one, and stays in sync across tabs.
- `ThemeToggle` renders a `<button>` element with your own content. `ThemeIcon` renders the sun and moon icon.

Breaking changes:

- `Toggle` renders a `<button>` element with the `astro-theme-toggle` class. The `<astro-theme-toggle>` custom element is removed.
- The `astro-theme-toggle/client` and `astro-theme-toggle/components` entries are removed. Import everything from `astro-theme-toggle`.
- `getTheme()` can return `"system"`. Use `getDisplayTheme()` for the theme that the page shows.
- The `window.astroThemeToggle` global is removed.
