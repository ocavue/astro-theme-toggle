<script lang="ts">
  import { ThemeToggle, useDisplayTheme } from 'transition-theme-toggle/svelte'

  import {
    getSelectedAnimation,
    resolveAnimation,
    subscribeSelection,
  } from '../scripts/selection.ts'

  import { DEFAULT_ANIMATION } from './animations.ts'
  import { icons } from './icons.ts'

  const displayTheme = useDisplayTheme()
  let selected = $state(DEFAULT_ANIMATION)

  $effect(() => {
    const update = () => {
      selected = getSelectedAnimation()
    }
    update()
    return subscribeSelection(update)
  })
</script>

<ThemeToggle
  class="live-toggle"
  aria-label="Toggle theme"
  animation={resolveAnimation(selected)}
>
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.75"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    {@html displayTheme.current === 'dark' ? icons.moon : icons.sun}
  </svg>
</ThemeToggle>
