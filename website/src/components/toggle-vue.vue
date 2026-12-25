<script setup lang="ts">
import { Moon, Sun } from '@lucide/vue'
import { ThemeToggle } from 'transition-theme-toggle/vue'
import { onMounted, onUnmounted, shallowRef } from 'vue'

import {
  getSelectedAnimation,
  resolveAnimation,
  subscribeSelection,
} from '../scripts/selection.ts'
import { DEFAULT_ANIMATION } from './animations.ts'

const selected = shallowRef(DEFAULT_ANIMATION)
let unsubscribe: VoidFunction | undefined

function update() {
  selected.value = getSelectedAnimation()
}

onMounted(() => {
  update()
  unsubscribe = subscribeSelection(update)
})

onUnmounted(() => unsubscribe?.())
</script>

<template>
  <ThemeToggle
    class="live-toggle"
    aria-label="Toggle theme"
    :animation="resolveAnimation(selected)"
  >
    <Moon class="icon-moon" :stroke-width="1.75" />
    <Sun class="icon-sun" :stroke-width="1.75" />
  </ThemeToggle>
</template>
