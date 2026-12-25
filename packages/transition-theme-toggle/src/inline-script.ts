import { applyTheme, watchTheme } from './theme.ts'

applyTheme()
document.addEventListener('astro:after-swap', applyTheme)
watchTheme(applyTheme)
