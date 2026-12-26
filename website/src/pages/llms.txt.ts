import type { APIRoute } from 'astro'

import skill from '../../../packages/transition-theme-toggle/skills/transition-theme-toggle/SKILL.md?raw'

const FRONTMATTER = /^---\n[\s\S]*?\n---\n+/

export const GET: APIRoute = () => {
  return new Response(skill.replace(FRONTMATTER, ''), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
