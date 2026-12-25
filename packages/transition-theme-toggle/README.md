# transition-theme-toggle

[![NPM version](https://img.shields.io/npm/v/transition-theme-toggle?color=a1b858&label=)](https://www.npmjs.com/package/transition-theme-toggle)

A light and dark theme toggle with animated transitions, for Astro, React, Preact, Vue, Solid, Svelte, and plain HTML.

**[See the demos and examples →](https://astro-theme-toggle.pages.dev)**

## Installation

```bash
npm install transition-theme-toggle
```

## Usage

Put `ThemeScript` in the `<head>`, and a `ThemeToggle` anywhere on the page.

```astro
---
import {
  ThemeIcon,
  ThemeScript,
  ThemeToggle,
} from 'transition-theme-toggle/astro'
---

<html lang="en">
  <head>
    <ThemeScript />
  </head>
  <body>
    <ThemeToggle animation="ripple" aria-label="Toggle theme">
      <ThemeIcon />
    </ThemeToggle>
  </body>
</html>
```

`ThemeScript` sets the `dark` class, the `data-theme` attribute, and the `color-scheme` style on the `<html>` element. Style your page with any of them.

`ThemeToggle` renders a `<button>` element with your content. `ThemeIcon` renders an `<svg>` element that shows a sun in the light theme and a moon in the dark theme.

| Entry                            | Exports                                                                  |
| -------------------------------- | ------------------------------------------------------------------------ |
| `transition-theme-toggle/astro`  | `ThemeScript`, `ThemeToggle`, `ThemeIcon`                                |
| `transition-theme-toggle/react`  | `ThemeScript`, `ThemeToggle`, `ThemeIcon`, `useTheme`, `useDisplayTheme` |
| `transition-theme-toggle/preact` | `ThemeScript`, `ThemeToggle`, `ThemeIcon`, `useTheme`, `useDisplayTheme` |
| `transition-theme-toggle/vue`    | `ThemeScript`, `ThemeToggle`, `ThemeIcon`, `useTheme`, `useDisplayTheme` |
| `transition-theme-toggle/solid`  | `ThemeScript`, `ThemeToggle`, `ThemeIcon`, `useTheme`, `useDisplayTheme` |
| `transition-theme-toggle/svelte` | `ThemeScript`, `ThemeToggle`, `ThemeIcon`, `useTheme`, `useDisplayTheme` |
| `transition-theme-toggle/web`    | `registerCustomElement` for `<transition-theme-toggle>`                  |
| `transition-theme-toggle`        | `getTheme`, `getDisplayTheme`, `setTheme`, `toggleTheme`, ...            |

## Animations

The `animation` prop takes `"ripple"` (default), `"circle"`, `"diamond"`, `"diagonal"`, `"wipe"`, `"split"`, `"blur"`, `"zoom"`, `"fade"`, `"none"`, or your own function. A built-in animation loads on demand.

```ts
import type { TransitionAnimation } from 'transition-theme-toggle'

const instant: TransitionAnimation = ({ update }) => {
  update()
}
```

On the web component, set your function as the `animation` property.

An Astro component takes only an animation name. For your own function, call `handleToggleClick` in a `click` listener:

```astro
<button type="button" id="theme-toggle">Toggle</button>

<script>
  import { handleToggleClick } from 'transition-theme-toggle'

  import { instant } from './instant'

  const toggle = document.getElementById('theme-toggle')
  toggle?.addEventListener('click', (event) => {
    handleToggleClick(event, instant)
  })
</script>
```

## Content Security Policy

`ThemeScript` renders an inline script. Add `themeScriptHash` from `transition-theme-toggle` to the `script-src` directive of your policy, or pass a `nonce` prop to `ThemeScript`.

`ThemeIcon` holds an inline `<style>` element. With a `style-src` directive that blocks inline styles, render your own icon.

## License

MIT
