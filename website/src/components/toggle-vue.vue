<script setup lang="ts">
import { Moon, Sun } from '@lucide/vue'
import { ThemeToggle } from 'transition-theme-toggle/vue'
</script>

<template>
  <ThemeToggle class="live-toggle" aria-label="Toggle theme">
    <Moon class="icon-moon" :stroke-width="1.75" />
    <Sun class="icon-sun" :stroke-width="1.75" />
  </ThemeToggle>
</template>
