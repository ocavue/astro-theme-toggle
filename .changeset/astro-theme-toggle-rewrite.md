---
'astro-theme-toggle': minor
---

Add transition animations and a system theme preference.

- `Toggle` has an `animation` prop: `"ripple"`, `"sparkle"`, `"sunburst"`, `"mosaic"`, `"iris"`, `"heart"`, `"clock"`, `"circle"`, `"diamond"`, `"hexagon"`, `"square"`, `"diagonal"`, `"wipe"`, `"sweep"`, `"split"`, `"scanline"`, `"blinds"`, `"blur"`, `"zoom"`, `"fade"`, or `"none"`.
- The theme follows the system theme until the user picks one, and stays in sync across tabs.

Breaking changes:

- The custom element is `<transition-theme-toggle>`. Its icon classes are `transition-theme-toggle-icon-light` and `transition-theme-toggle-icon-dark`.
- The `astro-theme-toggle/client` and `astro-theme-toggle/components` entries are removed. Import everything from `astro-theme-toggle`.
- `getTheme()` can return `"system"`. Use `getDisplayTheme()` for the theme that the page shows.
- The `window.astroThemeToggle` global is removed.
