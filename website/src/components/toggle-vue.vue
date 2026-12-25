<script setup lang="ts">
import { Moon, Sun } from '@lucide/vue'
import { ThemeToggle } from 'transition-theme-toggle/vue'
</script>

<template>
  <ThemeToggle class="live-toggle" aria-label="Toggle theme">
    <Moon class="icon-moon" />
    <Sun class="icon-sun" />
  </ThemeToggle>
</template>
