# transition-theme-toggle

[![NPM version](https://img.shields.io/npm/v/transition-theme-toggle?color=a1b858&label=)](https://www.npmjs.com/package/transition-theme-toggle)

A light and dark theme toggle that changes the theme with an animated [view transition](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API). For Astro, React, Preact, Vue, Solid, Svelte, and plain HTML.

[![The page changes between the light and the dark theme with four different animations](https://transition-theme-toggle.ocavue.com/demo.gif)](https://transition-theme-toggle.ocavue.com)

**[Try every animation on the website →](https://transition-theme-toggle.ocavue.com)**

## What you get

- **A theme that stays.** The user picks light or dark, and the page keeps that choice. Without a choice, the page follows the system theme.
- **No flash on load.** An inline script applies the theme before the first paint, so a server-rendered page never shows the wrong theme.
- **18 animations.** `ripple`, `circle`, `mosaic`, `sparkle`, and more. Each one loads when the page needs it.
- **Your own animation in a few lines.** An animation is a function that returns keyframes.
- **One package for each framework.** Components for Astro, React, Preact, Vue, Solid, and Svelte, a custom element for plain HTML, and functions that work without a framework.

## Quick start

```bash
npm install transition-theme-toggle
```

Put `ThemeScript` in the `<head>`, and a `ThemeToggle` anywhere on the page. This is a React layout:

```tsx
import {
  ThemeIcon,
  ThemeScript,
  ThemeToggle,
} from 'transition-theme-toggle/react'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <ThemeToggle animation="ripple" aria-label="Toggle theme">
          <ThemeIcon />
        </ThemeToggle>
        {children}
      </body>
    </html>
  )
}
```

Then make your styles follow the theme. The package sets the `dark` class, the `data-theme` attribute, and the `color-scheme` style on the `<html>` element. Use any of them:

```css
:root {
  --background: white;
}

.dark {
  --background: black;
}
```

The other frameworks have the same three components. The [website](https://transition-theme-toggle.ocavue.com/#usage) shows the code for each one.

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

## How it works

### The theme

The package keeps two values:

- The **theme** is what the user prefers: `"light"`, `"dark"`, or `"system"`. The default is `"system"`.
- The **display theme** is what the page shows: `"light"` or `"dark"`. With the `"system"` theme, it follows the `prefers-color-scheme` media query.

A `"light"` or `"dark"` theme is saved in `localStorage` under the key `theme-toggle`. The `"system"` theme saves nothing. A toggle switches the display theme. When the new display theme equals the system theme, the theme goes back to `"system"`, so the page follows the system again.

The page also follows a change of the system theme, and a change that another tab makes.

### The first paint

A server does not know the theme of the user. `ThemeScript` renders a small inline script that reads the theme and writes the display theme to the `<html>` element before the browser paints. The page has the right theme from the first frame.

The package does not style your page. It writes these three things, and your CSS reads them:

- The `dark` class, in the dark theme only.
- The `data-theme` attribute: `"light"` or `"dark"`.
- The `color-scheme` style, which the browser uses for scrollbars, form controls, and the CSS `light-dark()` function.

### The transition

On a toggle, the package calls [`document.startViewTransition()`](https://developer.mozilla.org/en-US/docs/Web/API/Document/startViewTransition). The browser takes a picture of the page in the old theme, changes the theme, and puts the new page on top of the picture. The animation then moves, clips, or masks these two layers with the [Web Animations API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API).

A browser without the View Transition API changes the theme at once, without an animation.

## API

### Components

- `ThemeScript` renders the inline script. It takes a `nonce` prop.
- `ThemeToggle` renders a `<button>` element with your content. It takes an `animation` prop and every prop of a button.
- `ThemeIcon` renders an `<svg>` element that shows a sun in the light theme and a moon in the dark theme. You can put your own content in `ThemeToggle` instead.

On a page without a framework, `registerCustomElement()` defines the `<transition-theme-toggle>` element. It has the `button` role and an `animation` attribute.

### Animations

The `animation` prop takes `"ripple"` (default), `"circle"`, `"mosaic"`, `"sweep"`, `"wipe"`, `"diagonal"`, `"blur"`, `"zoom"`, `"fade"`, `"diamond"`, `"hexagon"`, `"square"`, `"split"`, `"scanline"`, `"sparkle"`, `"heart"`, `"clock"`, `"none"`, or your own function.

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

On the custom element, the `animation` attribute also takes the object as JSON: `animation='{"name":"circle","reverse":true}'`.

### Your own animation

An animation is a function. It receives the size of the page and the point where the user triggered the toggle. It returns the keyframes of the old theme layer, the new theme layer, or both, in the format of [`Element.animate()`](https://developer.mozilla.org/en-US/docs/Web/API/Element/animate):

```ts
import type { TransitionAnimation } from 'transition-theme-toggle'

const drop: TransitionAnimation = ({ height }) => ({
  new: {
    keyframes: { transform: [`translateY(-${height}px)`, 'translateY(0)'] },
    duration: 400,
    easing: 'ease-out',
  },
})
```

Pass the function as the `animation` prop. On the custom element, set it as the `animation` property.

An Astro component takes an animation name or an object. For your own function, call `handleToggleClick` in a `click` listener:

```astro
<button type="button" id="theme-toggle">Toggle</button>

<script>
  import { handleToggleClick } from 'transition-theme-toggle'

  import { drop } from './drop'

  const toggle = document.getElementById('theme-toggle')
  toggle?.addEventListener('click', (event) => {
    handleToggleClick(event, drop)
  })
</script>
```

### Read and set the theme

`useTheme()` and `useDisplayTheme()` give the theme and the display theme to a component. On the server and until the component mounts, they give `"system"` and `"light"`.

The `transition-theme-toggle` entry has functions that work without a framework:

| Function                                          | Description                                                              |
| ------------------------------------------------- | ------------------------------------------------------------------------ |
| `getTheme()`                                      | Returns the theme.                                                       |
| `getDisplayTheme()`                               | Returns the display theme.                                               |
| `setTheme(theme)`                                 | Saves the theme and applies it, without an animation.                    |
| `toggleTheme()`                                   | Toggles the display theme, without an animation.                         |
| `setThemeAt(theme, clientX, clientY, animation?)` | Sets the theme with an animation that starts at the point.               |
| `toggleThemeAt(clientX, clientY, animation?)`     | Toggles the display theme with an animation that starts at the point.    |
| `handleToggleClick(event, animation?)`            | A `click` listener that toggles the display theme with an animation.     |
| `subscribeThemeChange(callback)`                  | Calls the callback on a change. Returns a function that stops the calls. |
| `preloadAnimation(name)`                          | Downloads a built-in animation ahead of the first toggle.                |

## Content Security Policy

`ThemeScript` renders an inline script. Add `themeScriptHash` from `transition-theme-toggle` to the `script-src` directive of your policy, or pass a `nonce` prop to `ThemeScript`.

`ThemeIcon` holds an inline `<style>` element. With a `style-src` directive that blocks inline styles, render your own icon.

## Using with AI agents

The package ships an [agent skill](https://agentskills.io) at [`skills/transition-theme-toggle/SKILL.md`](https://github.com/ocavue/transition-theme-toggle/blob/master/packages/transition-theme-toggle/skills/transition-theme-toggle/SKILL.md). It tells an AI coding agent how to add the toggle to your project.

- With pnpm 12.11 or later, run `pnpm approve` after the install. pnpm then links the skill into the skill directories of your agents.
- With another package manager, run `npx skills add ocavue/transition-theme-toggle`.
- Without an install, give your agent this prompt:

  ```text
  Read https://transition-theme-toggle.ocavue.com/llms.txt and add a light and dark theme toggle to this project with transition-theme-toggle.
  ```

## License

MIT
