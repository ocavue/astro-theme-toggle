# astro-theme-toggle

[![NPM version](https://img.shields.io/npm/v/astro-theme-toggle?color=a1b858&label=)](https://www.npmjs.com/package/astro-theme-toggle)

A light and dark theme toggle with animated transitions, for Astro.

**[See the demos and examples →](https://transition-theme-toggle.ocavue.com)**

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

The `animation` prop takes `"ripple"` (default), `"circle"`, `"mosaic"`, `"sweep"`, `"wipe"`, `"diagonal"`, `"blur"`, `"zoom"`, `"fade"`, `"diamond"`, `"hexagon"`, `"square"`, `"split"`, `"scanline"`, `"sparkle"`, `"heart"`, `"clock"`, `"none"`. To change how an animation plays, pass an object with its `name` and options, for example `{ name: 'circle', reverse: true }`.

## License

MIT
