import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: './src/index.ts',
  format: 'esm',
  platform: 'neutral',
  dts: true,
  deps: {
    neverBundle: [/\.astro$/],
  },
  copy: [
    {
      from: './src/**/*.astro',
      to: './dist',
      flatten: false,
    },
  ],
})
