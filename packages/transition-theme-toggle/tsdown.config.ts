import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: {
    index: './src/index.ts',
    web: './src/web/index.ts',
    react: './src/react/index.ts',
    preact: './src/preact/index.ts',
    vue: './src/vue/index.ts',
    solid: './src/solid/index.ts',
    'svelte/index': './src/svelte/index.ts',
    'svelte/internal': './src/svelte/internal.ts',
    'astro/index': './src/astro/index.ts',
    'astro/client': './src/astro/client.ts',
    'astro/props': './src/astro/props.ts',
    'presets/ripple': './src/presets/ripple.ts',
    'presets/circle': './src/presets/circle.ts',
    'presets/diamond': './src/presets/diamond.ts',
    'presets/diagonal': './src/presets/diagonal.ts',
    'presets/wipe': './src/presets/wipe.ts',
    'presets/split': './src/presets/split.ts',
    'presets/blur': './src/presets/blur.ts',
    'presets/zoom': './src/presets/zoom.ts',
    'presets/fade': './src/presets/fade.ts',
    'presets/none': './src/presets/none.ts',
  },
  outDir: './dist',
  format: 'esm',
  platform: 'browser',
  sourcemap: true,
  dts: { sourcemap: false },
  deps: {
    neverBundle: [/\.astro$/, /\.svelte$/],
  },
  copy: [
    {
      from: './src/astro/**/*.astro',
      to: './dist',
      flatten: false,
    },
    {
      from: './src/svelte/**/*.svelte{,.d.ts}',
      to: './dist',
      flatten: false,
    },
  ],
})
