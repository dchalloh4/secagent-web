<script setup lang="ts">
const links = [
  { label: 'Services', href: '#services' },
  { label: 'How it works', href: '#process' },
  { label: 'Results', href: '#results' },
  { label: 'FAQ', href: '#faq' }
]

function go(hash: string) {
  if (process.client) {
    document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-slate-200/60 bg-white/70 backdrop-blur dark:border-slate-800/60 dark:bg-slate-950/60">
    <UContainer class="flex items-center justify-between py-3">

      <div class="flex items-center gap-3">
        <NuxtLink to="/" class="flex items-center gap-2 font-semibold tracking-tight">
          <span class="inline-flex size-9 items-center justify-center rounded-xl bg-emerald-500/10 ring-1 ring-slate-200/60 dark:ring-slate-800/60">
            <span class="text-emerald-500 text-sm font-semibold">Me</span>
          </span>
          <span>MePatner</span>
          <UBadge variant="soft" color="neutral" size="sm">AI automation</UBadge>
        </NuxtLink>
      </div>

      <nav class="hidden items-center gap-1 md:flex">
        <UButton
          v-for="l in links"
          :key="l.href"
          color="neutral"
          variant="ghost"
          size="sm"
          @click="go(l.href)"
        >
          {{ l.label }}
        </UButton>
      </nav>

      <div class="flex items-center gap-2">
        <ClientOnly>
          <ThemeToggle />
          <template #fallback>
            <div class="size-8"></div>
          </template>
        </ClientOnly>
        <UButton
          color="primary"
          variant="solid"
          size="sm"
          @click="go('#contact')"
        >
          Book a quick call
        </UButton>
      </div>

    </UContainer>
  </header>
</template>