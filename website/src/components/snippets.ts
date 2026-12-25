import { ANIMATIONS, type AnimationInfo } from './animations.ts'

export interface SnippetLine {
  text: string
  animation?: string
}

export interface Snippet {
  id: string
  name: string
  lang: 'astro' | 'tsx' | 'vue' | 'svelte' | 'html'
  lines: SnippetLine[]
}

type Template = (animation: AnimationInfo) => Array<string | false>

function toLines(text: string | false, animation?: string): SnippetLine[] {
  if (text === false) return []
  return text.split('\n').map((line) => ({ text: line, animation }))
}

function mergeAnimations(template: Template): SnippetLine[] {
  const variants = ANIMATIONS.map((animation) => template(animation))
  const [first = []] = variants

  return first.flatMap((text, i) => {
    const texts = variants.map((variant) => variant[i] ?? false)
    if (texts.every((other) => other === text)) return toLines(text)
    return texts.flatMap((other, j) => toLines(other, ANIMATIONS[j]?.name))
  })
}

export function getCode(lines: SnippetLine[], animation: string): string {
  return lines
    .filter((line) => !line.animation || line.animation === animation)
    .map((line) => line.text)
    .join('\n')
}

const astro: Template = ({ name, preset }) => [
  `---`,
  preset
    ? `import { ThemeIcon, ThemeScript, ThemeToggle } from 'transition-theme-toggle/astro'`
    : `import { ThemeIcon, ThemeScript } from 'transition-theme-toggle/astro'`,
  `---

<html lang="en">
  <head>
    <ThemeScript />
  </head>
  <body>`,
  preset
    ? `    <ThemeToggle animation="${name}" aria-label="Toggle theme">
      <ThemeIcon />
    </ThemeToggle>`
    : `    <button type="button" id="theme-toggle" aria-label="Toggle theme">
      <ThemeIcon />
    </button>

    <script>
      import { handleToggleClick } from 'transition-theme-toggle'

      import { ${name} } from './${name}'

      const toggle = document.getElementById('theme-toggle')
      toggle?.addEventListener('click', (event) => {
        handleToggleClick(event, ${name})
      })
    </script>`,
  `  </body>
</html>`,
]

function jsx(entry: string, htmlAttributes: string): Template {
  return ({ name, preset }) => [
    `import { ThemeIcon, ThemeScript, ThemeToggle } from 'transition-theme-toggle/${entry}'`,
    !preset && `\nimport { ${name} } from './${name}'`,
    `
export default function Layout() {
  return (
    <html lang="en"${htmlAttributes}>
      <head>
        <ThemeScript />
      </head>
      <body>`,
    preset
      ? `        <ThemeToggle animation="${name}" aria-label="Toggle theme">`
      : `        <ThemeToggle animation={${name}} aria-label="Toggle theme">`,
    `          <ThemeIcon />
        </ThemeToggle>
      </body>
    </html>
  )
}`,
  ]
}

const vue: Template = ({ name, preset }) => [
  `<script setup lang="ts">
import { ThemeIcon, ThemeScript, ThemeToggle } from 'transition-theme-toggle/vue'`,
  !preset && `\nimport { ${name} } from './${name}'`,
  `</script>

<template>
  <Head>
    <ThemeScript />
  </Head>`,
  preset
    ? `  <ThemeToggle animation="${name}" aria-label="Toggle theme">`
    : `  <ThemeToggle :animation="${name}" aria-label="Toggle theme">`,
  `    <ThemeIcon />
  </ThemeToggle>
</template>`,
]

const svelte: Template = ({ name, preset }) => [
  `<script lang="ts">
  import { ThemeIcon, ThemeScript, ThemeToggle } from 'transition-theme-toggle/svelte'`,
  !preset && `\n  import { ${name} } from './${name}'`,
  `</script>

<svelte:head>
  <ThemeScript />
</svelte:head>
`,
  preset
    ? `<ThemeToggle animation="${name}" aria-label="Toggle theme">`
    : `<ThemeToggle animation={${name}} aria-label="Toggle theme">`,
  `  <ThemeIcon />
</ThemeToggle>`,
]

const html: Template = ({ name, preset }) => [
  preset
    ? `<transition-theme-toggle animation="${name}">`
    : `<transition-theme-toggle>`,
  `  Toggle
</transition-theme-toggle>

<script type="module">
  import { registerCustomElement } from 'transition-theme-toggle/web'`,
  !preset && `\n  import { ${name} } from './${name}.js'`,
  `
  registerCustomElement()`,
  !preset &&
    `
  for (const toggle of document.querySelectorAll('transition-theme-toggle')) {
    toggle.animation = ${name}
  }`,
  `</script>`,
]

export const snippets: Snippet[] = [
  {
    id: 'astro',
    name: 'Astro',
    lang: 'astro',
    lines: mergeAnimations(astro),
  },
  {
    id: 'react',
    name: 'React',
    lang: 'tsx',
    lines: mergeAnimations(jsx('react', ' suppressHydrationWarning')),
  },
  {
    id: 'preact',
    name: 'Preact',
    lang: 'tsx',
    lines: mergeAnimations(jsx('preact', '')),
  },
  {
    id: 'vue',
    name: 'Vue',
    lang: 'vue',
    lines: mergeAnimations(vue),
  },
  {
    id: 'solid',
    name: 'Solid',
    lang: 'tsx',
    lines: mergeAnimations(jsx('solid', '')),
  },
  {
    id: 'svelte',
    name: 'Svelte',
    lang: 'svelte',
    lines: mergeAnimations(svelte),
  },
  {
    id: 'html',
    name: 'Web Component',
    lang: 'html',
    lines: mergeAnimations(html),
  },
]
