export interface Snippet {
  id: string
  name: string
  lang: 'astro' | 'tsx' | 'vue' | 'html'
  tag: string
  code: string
}

const astro = `---
import { ThemeScript, Toggle } from 'transition-theme-toggle/astro'
---

<html lang="en">
  <head>
    <ThemeScript />
  </head>
  <body>
    <Toggle animation="ripple" />
  </body>
</html>`

const react = `import { ThemeScript, ThemeToggle } from 'transition-theme-toggle/react'

export default function Layout() {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <ThemeToggle animation="ripple">Toggle</ThemeToggle>
      </body>
    </html>
  )
}`

const vue = `<script setup lang="ts">
import { ThemeScript, ThemeToggle } from 'transition-theme-toggle/vue'
</script>

<template>
  <Head>
    <ThemeScript />
  </Head>
  <ThemeToggle animation="ripple">Toggle</ThemeToggle>
</template>`

const solid = `import { ThemeScript, ThemeToggle } from 'transition-theme-toggle/solid'

export default function Layout() {
  return (
    <html lang="en">
      <head>
        <ThemeScript />
      </head>
      <body>
        <ThemeToggle animation="ripple">Toggle</ThemeToggle>
      </body>
    </html>
  )
}`

const html = `<transition-theme-toggle animation="ripple">
  Toggle
</transition-theme-toggle>

<script type="module">
  import { applyTheme } from 'transition-theme-toggle'
  import { registerCustomElement } from 'transition-theme-toggle/web'

  applyTheme()
  registerCustomElement()
</script>`

export const snippets: Snippet[] = [
  { id: 'astro', name: 'Astro', lang: 'astro', tag: '<Toggle />', code: astro },
  {
    id: 'react',
    name: 'React',
    lang: 'tsx',
    tag: '<ThemeToggle />',
    code: react,
  },
  { id: 'vue', name: 'Vue', lang: 'vue', tag: '<ThemeToggle />', code: vue },
  {
    id: 'solid',
    name: 'Solid',
    lang: 'tsx',
    tag: '<ThemeToggle />',
    code: solid,
  },
  {
    id: 'html',
    name: 'HTML',
    lang: 'html',
    tag: '<transition-theme-toggle>',
    code: html,
  },
]
