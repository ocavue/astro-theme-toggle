<script lang="ts">
  import { ThemeIcon, ThemeToggle } from 'transition-theme-toggle/svelte'

  import {
    getSelectedAnimation,
    resolveAnimation,
    subscribeSelection,
  } from '../scripts/selection.ts'

  import { DEFAULT_ANIMATION } from './animations.ts'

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
  <ThemeIcon stroke-width="1.75" />
</ThemeToggle>
