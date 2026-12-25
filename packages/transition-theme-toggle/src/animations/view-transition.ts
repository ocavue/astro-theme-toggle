const STYLE_CONTENT =
  '::view-transition-old(root), ::view-transition-new(root) { animation: none; mix-blend-mode: normal; }'

function injectTemporaryStyles(): HTMLStyleElement {
  const style = document.createElement('style')
  style.textContent = STYLE_CONTENT
  document.head.appendChild(style)
  return style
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

  const style = injectTemporaryStyles()
  const removeStyle = () => style.remove()

  const transition = document.startViewTransition(update)
  void transition.finished.then(removeStyle, removeStyle)

  try {
    await transition.ready
    return true
  } catch {
    return false
  }
}
