<script lang="ts">
  import {
    themeIconAttributes,
    themeIconHtml,
    type ThemeIconProps,
  } from 'transition-theme-toggle/svelte/internal'

  let props: ThemeIconProps = $props()
</script>

<svg {...themeIconAttributes} {...props}>
  {@html themeIconHtml}
</svg>
