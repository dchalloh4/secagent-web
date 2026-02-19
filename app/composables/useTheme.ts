import { useDark, useToggle } from '@vueuse/core'

export function useTheme() {
  const isDark = useDark({
    storageKey: 'mepatner-theme',
    valueDark: 'dark',
    valueLight: 'light',
    selector: 'html'
  })
  const toggle = useToggle(isDark)

  return { isDark, toggle }
}

