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
  props: {
    /**
     * The name of a built-in animation, or your own animation function.
     *
     * @default "ripple"
     */
    animation: {
      type: [String, Function] as PropType<AnimationInput>,
      default: undefined,
    },
  },
  setup(props, { slots }) {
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
          onClick: (event: MouseEvent) => {
            handleToggleClick(event, props.animation)
          },
        },
        slots.default?.(),
      )
    }
  },
})
