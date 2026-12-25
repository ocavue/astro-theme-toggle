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

The `animation` prop takes `"ripple"` (default), `"circle"`, `"mosaic"`, `"sweep"`, `"wipe"`, `"diagonal"`, `"blur"`, `"zoom"`, `"fade"`, `"diamond"`, `"hexagon"`, `"square"`, `"split"`, `"scanline"`, `"sparkle"`, `"heart"`, `"clock"`, `"none"`, or your own animation. A built-in animation loads on demand.

To change how a built-in animation plays, pass an object with its `name` and options:

```tsx
<ThemeToggle animation={{ name: 'circle', reverse: true, duration: 800 }} />
```

| Option     | Animations                                    | Description                                                                                   |
| ---------- | --------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `duration` | All except `fade` and `none`                  | The duration in milliseconds.                                                                 |
| `easing`   | All except `fade` and `none`                  | The CSS easing function.                                                                      |
| `reverse`  | All except `blur`, `zoom`, `fade`, and `none` | Plays the animation backward: the shape closes over the old theme.                            |
| `origin`   | `sparkle`                                     | `"center"` (default) starts at the center of the page. `"pointer"` starts at the click point. |

On the web component, the `animation` attribute also takes the object as JSON: `animation='{"name":"circle","reverse":true}'`.

For your own animation, write a function:

```ts
import type { TransitionAnimation } from 'transition-theme-toggle'

const instant: TransitionAnimation = ({ update }) => {
  update()
}
```

To animate the old and the new theme layers with keyframes, write an `AnimationDefinition` instead. Its `createSpec()` method receives the size of the page and the point where the user triggered the toggle:

```ts
import type { AnimationDefinition } from 'transition-theme-toggle'

const drop: AnimationDefinition = {
  createSpec({ height }) {
    return {
      new: {
        keyframes: { transform: [`translateY(-${height}px)`, 'translateY(0)'] },
        duration: 400,
        easing: 'ease-out',
      },
    }
  },
}
```

On the web component, set your function or definition as the `animation` property.

An Astro component takes an animation name or an object. For your own animation, call `handleToggleClick` in a `click` listener:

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
