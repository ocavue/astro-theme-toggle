import type { Component } from 'svelte'
import type { ThemeScriptProps } from 'transition-theme-toggle/svelte/internal'

/**
 * Renders an inline `<script>` that applies the theme before the page paints.
 * Put it in the `<svelte:head>` of a server-rendered page.
 */
declare const ThemeScript: Component<ThemeScriptProps>

export default ThemeScript
