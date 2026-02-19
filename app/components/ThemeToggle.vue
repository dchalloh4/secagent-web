<script setup lang="ts">
const { isDark, toggle } = useTheme()
</script>

<template>
  <UButton
    :icon="isDark ? 'i-lucide-moon' : 'i-lucide-sun'"
    color="neutral"
    variant="ghost"
    size="sm"
    aria-label="Toggle theme"
    @click="toggle()"
  />
</template>

