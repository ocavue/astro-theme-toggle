# transition-theme-toggle

[![NPM version](https://img.shields.io/npm/v/transition-theme-toggle?color=a1b858&label=)](https://www.npmjs.com/package/transition-theme-toggle)

A light and dark theme toggle with animated [view transitions](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API), for Astro, React, Preact, Vue, Solid, Svelte, and plain HTML.

[![The page changes between the light and the dark theme with four different animations](https://transition-theme-toggle.ocavue.com/demo.gif)](https://transition-theme-toggle.ocavue.com)

**[Try every animation →](https://transition-theme-toggle.ocavue.com)**

- **Remembers the choice**, and follows the system theme until the user makes one.
- **No flash on load**: an inline script applies the theme before the first paint.
- **18 animations** that load on demand, or your own in a few lines.

## Quick start

```bash
npm install transition-theme-toggle
```

Put `ThemeScript` in the `<head>`, and a `ThemeToggle` anywhere on the page:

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

Then style the dark theme. The `<html>` element gets the `dark` class, the `data-theme` attribute, and the `color-scheme` style:

```css
.dark {
  --background: black;
}
```

Every framework has the same components. See the code for each one on the [website](https://transition-theme-toggle.ocavue.com/#usage).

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

- **Two values.** The _theme_ is what the user prefers: `"light"`, `"dark"`, or `"system"` (default). The _display theme_ is what the page shows: `"light"` or `"dark"`.
- **Storage.** `"light"` and `"dark"` are saved in `localStorage` under `theme-toggle`. A toggle that lands on the system theme goes back to `"system"`.
- **First paint.** `ThemeScript` is an inline script. It writes the display theme to the `<html>` element before the browser paints.
- **Transition.** The browser takes a picture of the old page and puts the new page on top. The animation moves, clips, or masks these two layers. A browser without view transitions changes the theme at once.

## Animations

The `animation` prop takes `"ripple"` (default), `"circle"`, `"mosaic"`, `"sweep"`, `"wipe"`, `"diagonal"`, `"blur"`, `"zoom"`, `"fade"`, `"diamond"`, `"hexagon"`, `"square"`, `"split"`, `"scanline"`, `"sparkle"`, `"heart"`, `"clock"`, `"none"`, or your own function.

Pass an object to set options:

```tsx
<ThemeToggle animation={{ name: 'circle', reverse: true, duration: 800 }} />
```

| Option     | Animations                                    | Description                                                           |
| ---------- | --------------------------------------------- | --------------------------------------------------------------------- |
| `duration` | All except `fade` and `none`                  | The duration in milliseconds.                                         |
| `easing`   | All except `fade` and `none`                  | The CSS easing function.                                              |
| `reverse`  | All except `blur`, `zoom`, `fade`, and `none` | Plays the animation backward: the shape closes over the old theme.    |
| `origin`   | `sparkle`                                     | Starts at the `"center"` (default) of the page or at the `"pointer"`. |

On the custom element, the `animation` attribute takes a name or the object as JSON.

### Your own animation

An animation is a function. It receives the page size and the click point, and returns [`Element.animate()`](https://developer.mozilla.org/en-US/docs/Web/API/Element/animate) keyframes for the `old` layer, the `new` layer, or both:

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

Pass it as the `animation` prop, or set it as the `animation` property of the custom element. The Astro component takes names and objects only, so call `handleToggleClick(event, drop)` in your own `click` listener there.

## Theme in code

`useTheme()` and `useDisplayTheme()` read the two values in a component. These functions work without a framework:

| Function                                          | Description                                               |
| ------------------------------------------------- | --------------------------------------------------------- |
| `getTheme()`, `getDisplayTheme()`                 | Return the theme and the display theme.                   |
| `setTheme(theme)`, `toggleTheme()`                | Change the theme without an animation.                    |
| `setThemeAt(theme, clientX, clientY, animation?)` | Sets the theme with an animation from the point.          |
| `toggleThemeAt(clientX, clientY, animation?)`     | Toggles the theme with an animation from the point.       |
| `handleToggleClick(event, animation?)`            | A `click` listener that toggles the theme.                |
| `subscribeThemeChange(callback)`                  | Calls the callback on a change. Returns an unsubscriber.  |
| `preloadAnimation(name)`                          | Downloads a built-in animation ahead of the first toggle. |

## Content Security Policy

- `ThemeScript` is an inline script. Pass it a `nonce` prop, or add `themeScriptHash` to your `script-src` directive.
- `ThemeIcon` holds an inline `<style>` element. If your `style-src` directive blocks it, render your own icon.

## Using with AI agents

The package ships an [agent skill](https://github.com/ocavue/transition-theme-toggle/blob/master/packages/transition-theme-toggle/skills/transition-theme-toggle/SKILL.md) that tells an AI coding agent how to add the toggle to your project.

- **pnpm 12.11 or later**: run `pnpm approve` after the install.
- **Other package managers**: run `npx skills add ocavue/transition-theme-toggle`.
- **Without an install**: give your agent this prompt:

  ```text
  Read https://transition-theme-toggle.ocavue.com/llms.txt and add a light and dark theme toggle to this project with transition-theme-toggle.
  ```

## License

MIT
