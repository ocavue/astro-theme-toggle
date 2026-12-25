const STYLE_ID = 'transition-theme-toggle-temporary-styles'
const STYLE_CONTENT =
  '::view-transition-old(root), ::view-transition-new(root) { animation: none; mix-blend-mode: normal; }'

function removeTemporaryStyles() {
  document.getElementById(STYLE_ID)?.remove()
}

function injectTemporaryStyles() {
  removeTemporaryStyles()
  const style = document.createElement('style')
  style.id = STYLE_ID
  style.textContent = STYLE_CONTENT
  document.head.appendChild(style)
}

/**
 * Starts a view transition without the default cross-fade. Returns `true`
 * when the pseudo-elements are ready for your own animation.
 *
 * @internal
 */
export async function startPlainViewTransition(
  update: () => void,
): Promise<boolean> {
  if (typeof document.startViewTransition !== 'function') {
    update()
    return false
  }

  injectTemporaryStyles()

  const transition = document.startViewTransition(update)
  void transition.finished.then(removeTemporaryStyles)

  try {
    await transition.ready
    return true
  } catch {
    return false
  }
}
