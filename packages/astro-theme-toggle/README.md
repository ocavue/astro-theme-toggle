# astro-theme-toggle

[![NPM version](https://img.shields.io/npm/v/astro-theme-toggle?color=a1b858&label=)](https://www.npmjs.com/package/astro-theme-toggle)

A light and dark theme toggle with animated transitions, for Astro.

**[See the demos and examples →](https://astro-theme-toggle.pages.dev)**

## Installation

```bash
npm install astro-theme-toggle
```

## Usage

```astro
---
import { ThemeScript, Toggle } from 'astro-theme-toggle'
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

The `animation` prop takes `"ripple"` (default), `"circle"`, `"diamond"`, `"hexagon"`, `"square"`, `"wipe"`, `"sweep"`, `"diagonal"`, `"split"`, `"scanline"`, `"sparkle"`, `"heart"`, `"mosaic"`, `"clock"`, `"blur"`, `"zoom"`, `"fade"`, `"none"`. To change how an animation plays, pass an object with its `name` and options, for example `{ name: 'circle', reverse: true }`.

## License

MIT
