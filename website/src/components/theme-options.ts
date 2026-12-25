import type { Theme } from 'transition-theme-toggle'

import type { IconName } from './icons.ts'

export interface ThemeOption {
  value: Theme
  label: string
  icon: IconName
}

export const THEME_OPTIONS: ThemeOption[] = [
  { value: 'system', label: 'System', icon: 'monitor' },
  { value: 'light', label: 'Light', icon: 'sun' },
  { value: 'dark', label: 'Dark', icon: 'moon' },
]
