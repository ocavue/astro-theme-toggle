---
name: transition-theme-toggle
description: Add a light and dark theme toggle with an animated view transition to a web page, with the transition-theme-toggle npm package. Use when you add or change a theme toggle, dark mode, or a theme transition animation in an Astro, React, Preact, Vue, Solid, Svelte, or plain HTML project.
---

# transition-theme-toggle

`transition-theme-toggle` is an npm package. It toggles a page between a light and a dark theme, and it plays an animation with the [View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API).

## Add the toggle to a project

1. Install the package with the package manager of the project, for example `npm install transition-theme-toggle`.
2. Find the framework of the project. Import from the entry of that framework:

   | Framework      | Entry                            |
   | -------------- | -------------------------------- |
   | Astro          | `transition-theme-toggle/astro`  |
   | React, Next.js | `transition-theme-toggle/react`  |
   | Preact         | `transition-theme-toggle/preact` |
   | Vue, Nuxt      | `transition-theme-toggle/vue`    |
   | Solid          | `transition-theme-toggle/solid`  |
   | Svelte         | `transition-theme-toggle/svelte` |
   | No framework   | `transition-theme-toggle/web`    |

3. Render `ThemeScript` in the `<head>` of the root layout. It is an inline script that applies the theme before the first paint.
4. Render `ThemeToggle` where the button goes. Give it an `aria-label`. Put `ThemeIcon`, or your own content, inside it.
5. Make the styles of the page follow the theme. See [Style the page](#style-the-page).

React example. The `<html>` element needs `suppressHydrationWarning`, because `ThemeScript` changes its attributes before hydration:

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

The Preact, Solid, Vue, Svelte, and Astro entries export the same three components with the same props. Preact and Solid use the JSX above without `suppressHydrationWarning`.

Vue:

```vue
<script setup lang="ts">
import {
  ThemeIcon,
  ThemeScript,
  ThemeToggle,
} from 'transition-theme-toggle/vue'
</script>

<template>
  <Head>
    <ThemeScript />
  </Head>
  <ThemeToggle animation="ripple" aria-label="Toggle theme">
    <ThemeIcon />
  </ThemeToggle>
</template>
```

Svelte:

```svelte
<script lang="ts">
  import {
    ThemeIcon,
    ThemeScript,
    ThemeToggle,
  } from 'transition-theme-toggle/svelte'
</script>

<svelte:head>
  <ThemeScript />
</svelte:head>

<ThemeToggle animation="ripple" aria-label="Toggle theme">
  <ThemeIcon />
</ThemeToggle>
```

Astro:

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

No framework. The custom element has the `button` role and works with the keyboard:

```html
<transition-theme-toggle animation="ripple" aria-label="Toggle theme">
  Toggle
</transition-theme-toggle>

<script type="module">
  import { registerCustomElement } from 'transition-theme-toggle/web'

  registerCustomElement()
</script>
```

## Style the page

The package does not style the page. It sets three things on the `<html>` element, and the styles of the project must use one of them:

- The `dark` class, in the dark theme only. Tailwind CSS uses it with `@custom-variant dark (&:where(.dark, .dark *));`.
- The `data-theme` attribute: `"light"` or `"dark"`.
- The `color-scheme` style: `light` or `dark`. The CSS `light-dark()` function follows it.

```css
:root {
  --background: white;
  --text: black;
}

.dark {
  --background: black;
  --text: white;
}
```

If the project already has its own theme logic (a script that reads `localStorage`, a `next-themes` provider, a `prefers-color-scheme` media query in CSS), remove it or replace it. Two sources of the theme make the page flash.

## How the theme is stored

- The user preference is `"light"`, `"dark"`, or `"system"`. The default is `"system"`, which follows the `prefers-color-scheme` media query.
- `"light"` and `"dark"` are saved in `localStorage` under the key `theme-toggle`. `"system"` removes the key.
- A toggle switches the page between light and dark. When the new theme equals the system theme, the preference goes back to `"system"`.
- The page follows changes of the system theme and changes from other tabs.

## Animations

The `animation` prop takes one of these names: `ripple` (default), `circle`, `mosaic`, `sweep`, `wipe`, `diagonal`, `blur`, `zoom`, `fade`, `diamond`, `hexagon`, `square`, `split`, `scanline`, `sparkle`, `heart`, `clock`, `none`. The code of an animation loads on demand.

To change how an animation plays, pass an object with its `name` and options:

```tsx
<ThemeToggle animation={{ name: 'circle', reverse: true, duration: 800 }} />
```

| Option     | Animations                                    | Description                                                                |
| ---------- | --------------------------------------------- | -------------------------------------------------------------------------- |
| `duration` | All except `fade` and `none`                  | The duration in milliseconds.                                              |
| `easing`   | All except `fade` and `none`                  | The CSS easing function.                                                   |
| `reverse`  | All except `blur`, `zoom`, `fade`, and `none` | Plays the animation backward: the shape closes over the old theme.         |
| `origin`   | `sparkle`                                     | `"center"` (default) or `"pointer"`: the point where the animation starts. |

On the custom element, the `animation` attribute takes a name, or the object as JSON: `animation='{"name":"circle","reverse":true}'`.

A browser without the View Transition API changes the theme at once, without an animation.

## Write your own animation

An animation is a function. It receives `{ width, height, x, y }` in pixels: the size of the page, and the point where the user triggered the toggle. It returns the keyframes and the timing of the old theme layer, the new theme layer, or both, in the format of [`Element.animate()`](https://developer.mozilla.org/en-US/docs/Web/API/Element/animate). The new layer is on top of the old layer.

```ts
import type { TransitionAnimation } from 'transition-theme-toggle'

export const drop: TransitionAnimation = ({ height }) => ({
  new: {
    keyframes: { transform: [`translateY(-${height}px)`, 'translateY(0)'] },
    duration: 400,
    easing: 'ease-out',
  },
})
```

- Each layer takes `keyframes`, `duration` (milliseconds), and the optional `easing` and `direction`.
- A function that returns `{}` changes the theme at once.
- Pass the function as the `animation` prop: `<ThemeToggle animation={drop} />`. On the custom element, set the `animation` property: `element.animation = drop`.
- The Astro `ThemeToggle` takes a name or an object only. For your own function in Astro, render a `<button>` and call `handleToggleClick` in a `click` listener:

  ```astro
  <button type="button" id="theme-toggle" aria-label="Toggle theme">Toggle</button>

  <script>
    import { handleToggleClick } from 'transition-theme-toggle'

    import { drop } from './drop'

    const toggle = document.getElementById('theme-toggle')
    toggle?.addEventListener('click', (event) => {
      handleToggleClick(event, drop)
    })
  </script>
  ```

## Read and set the theme in code

The framework entries, except Astro, export `useTheme()` and `useDisplayTheme()`. `useTheme()` gives the preference (`"light"`, `"dark"`, or `"system"`). `useDisplayTheme()` gives the theme that the page shows (`"light"` or `"dark"`).

| Entry         | Return value                                  |
| ------------- | --------------------------------------------- |
| React, Preact | The value.                                    |
| Vue           | A read-only ref.                              |
| Solid         | An accessor.                                  |
| Svelte        | An object with a reactive `current` property. |

On the server and until the component mounts, the preference is `"system"` and the display theme is `"light"`. Do not render theme-dependent markup from these values on the server. Use CSS that follows the `dark` class instead.

The `transition-theme-toggle` entry exports functions that work without a framework:

| Function                                          | Description                                                                 |
| ------------------------------------------------- | --------------------------------------------------------------------------- |
| `getTheme()`                                      | Returns the preference.                                                     |
| `getDisplayTheme()`                               | Returns the theme that the page shows.                                      |
| `setTheme(theme)`                                 | Saves the preference and applies it, without an animation.                  |
| `toggleTheme()`                                   | Toggles between light and dark, without an animation.                       |
| `setThemeAt(theme, clientX, clientY, animation?)` | Sets the theme with an animation that starts at the point.                  |
| `toggleThemeAt(clientX, clientY, animation?)`     | Toggles the theme with an animation that starts at the point.               |
| `handleToggleClick(event, animation?)`            | A `click` listener that toggles the theme with an animation.                |
| `subscribeThemeChange(callback)`                  | Calls the callback when the theme changes. Returns an unsubscribe function. |
| `preloadAnimation(name)`                          | Downloads a built-in animation ahead of the first toggle.                   |

For a control with three choices (light, dark, system), call `setThemeAt(theme, event.clientX, event.clientY)` from the `click` listener of each choice, and read the active choice with `useTheme()`.

## Content Security Policy

`ThemeScript` renders an inline script. With a `script-src` directive that blocks inline scripts, pass a `nonce` prop to `ThemeScript`, or add `themeScriptHash` from `transition-theme-toggle` to the directive.

`ThemeIcon` holds an inline `<style>` element. With a `style-src` directive that blocks inline styles, render your own icon inside `ThemeToggle`.

## Verify

1. Load the page with JavaScript on. The `<html>` element has the `data-theme` attribute before the first paint, and the page does not flash on reload in the dark theme.
2. Click the toggle. The page changes theme with the animation, and the `dark` class changes on the `<html>` element.
3. Reload the page. The theme stays.
