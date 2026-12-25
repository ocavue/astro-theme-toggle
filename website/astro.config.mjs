import react from '@astrojs/react'
import solid from '@astrojs/solid-js'
import vue from '@astrojs/vue'
import { defineConfig } from 'astro/config'

// https://astro.build/config
export default defineConfig({
  integrations: [
    react({ include: ['**/*-react.tsx'] }),
    solid({ include: ['**/*-solid.tsx'] }),
    vue(),
  ],
})
