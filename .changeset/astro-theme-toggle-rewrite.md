---
'astro-theme-toggle': minor
---

`astro-theme-toggle` now exports the Astro components of [`transition-theme-toggle`](https://www.npmjs.com/package/transition-theme-toggle).

Breaking changes:

- The custom element is `<transition-theme-toggle>`. Its icon classes are `transition-theme-toggle-icon-light` and `transition-theme-toggle-icon-dark`.
- The `astro-theme-toggle/client` and `astro-theme-toggle/components` entries are removed. Import `ThemeScript` and `Toggle` from `astro-theme-toggle`, and the JavaScript API from `transition-theme-toggle`.
- `getTheme()` can return `"system"`. Use `getDisplayTheme()` for the theme that the page shows.
- The `window.astroThemeToggle` global is removed.
