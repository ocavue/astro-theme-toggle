import { defineComponent, h, onMounted, type PropType } from 'vue'

import {
  getAnimationName,
  preloadAnimation,
  type AnimationInput,
} from '../animations/registry.ts'
import { handleToggleClick } from '../toggle.ts'

/**
 * Renders a `<button>` element that toggles the theme on click.
 */
export const ThemeToggle = /* @__PURE__ */ defineComponent({
  name: 'ThemeToggle',
  inheritAttrs: false,
  props: {
    /**
     * The name of a built-in animation, a built-in animation with its
     * options, or your own animation function.
     *
     * @default "ripple"
     */
    animation: {
      type: [String, Object, Function] as PropType<AnimationInput>,
      default: undefined,
    },
  },
  setup(props, { attrs, slots }) {
    onMounted(() => {
      const animationName = getAnimationName(props.animation)
      if (animationName) {
        preloadAnimation(animationName)
      }
    })

    return () => {
      return h(
        'button',
        {
          type: 'button',
          ...attrs,
          onClick: (event: MouseEvent) => {
            const listeners = [attrs.onClick].flat()
            for (const listener of listeners) {
              if (typeof listener === 'function') {
                ;(listener as (event: MouseEvent) => void)(event)
              }
            }
            if (!event.defaultPrevented) {
              handleToggleClick(event, props.animation)
            }
          },
        },
        slots.default?.(),
      )
    }
  },
})
