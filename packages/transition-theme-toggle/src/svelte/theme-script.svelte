<script lang="ts">
  import {
    getThemeScriptHtml,
    type ThemeScriptProps,
  } from 'transition-theme-toggle/svelte/internal'

  let { nonce }: ThemeScriptProps = $props()
</script>

{@html getThemeScriptHtml(nonce)}
