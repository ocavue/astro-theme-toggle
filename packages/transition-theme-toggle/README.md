# transition-theme-toggle

[![NPM version](https://img.shields.io/npm/v/transition-theme-toggle?color=a1b858&label=)](https://www.npmjs.com/package/transition-theme-toggle)

A light and dark theme toggle with animated transitions, for Astro, React, Vue, Solid, and plain HTML.

**[See the demos and examples →](https://astro-theme-toggle.pages.dev)**

## Installation

```bash
npm install transition-theme-toggle
```

## Usage

Put `ThemeScript` in the `<head>`, and a toggle anywhere on the page.

```astro
---
import { ThemeScript, Toggle } from 'transition-theme-toggle/astro'
---

<html lang="en">
  <head>
    <ThemeScript />
  </head>
  <body>
    <Toggle animation="ripple" />
  </body>
</html>
```

`ThemeScript` sets the `dark` class, the `data-theme` attribute, and the `color-scheme` style on the `<html>` element. Style your page with any of them.

| Entry                            | Exports                                                       |
| -------------------------------- | ------------------------------------------------------------- |
| `transition-theme-toggle/astro`  | `ThemeScript`, `Toggle`                                       |
| `transition-theme-toggle/react`  | `ThemeScript`, `ThemeToggle`, `useTheme`, `useDisplayTheme`   |
| `transition-theme-toggle/preact` | `ThemeScript`, `ThemeToggle`, `useTheme`, `useDisplayTheme`   |
| `transition-theme-toggle/vue`    | `ThemeScript`, `ThemeToggle`, `useTheme`, `useDisplayTheme`   |
| `transition-theme-toggle/solid`  | `ThemeScript`, `ThemeToggle`, `useTheme`, `useDisplayTheme`   |
| `transition-theme-toggle/svelte` | `ThemeScript`, `ThemeToggle`, `useTheme`, `useDisplayTheme`   |
| `transition-theme-toggle/web`    | `registerCustomElement` for `<transition-theme-toggle>`       |
| `transition-theme-toggle`        | `getTheme`, `getDisplayTheme`, `setTheme`, `toggleTheme`, ... |

## Animations

The `animation` prop takes `"ripple"` (default), `"sparkle"`, `"sunburst"`, `"mosaic"`, `"iris"`, `"heart"`, `"clock"`, `"circle"`, `"diamond"`, `"hexagon"`, `"square"`, `"diagonal"`, `"wipe"`, `"sweep"`, `"split"`, `"scanline"`, `"blinds"`, `"blur"`, `"zoom"`, `"fade"`, `"none"`, or your own function. A built-in animation loads on demand.

```ts
import type { TransitionAnimation } from 'transition-theme-toggle'

const instant: TransitionAnimation = ({ update }) => {
  update()
}
```

On the web component, set your function as the `customAnimation` property.

## Content Security Policy

`ThemeScript` renders an inline script. Add `themeScriptHash` from `transition-theme-toggle` to the `script-src` directive of your policy, or pass a `nonce` prop to `ThemeScript`.

## License

MIT
