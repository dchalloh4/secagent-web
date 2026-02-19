<script setup lang="ts">
useHead({
  title: 'MePatner — Security, DevOps & AI Automation by Charles Kaberere',
  meta: [
    {
      name: 'description',
      content:
        'Work directly with Charles Kaberere, a Security & DevOps engineer helping Kenyan businesses automate security, operations, and feedback workflows.'
    }
  ]
})
</script>

<template>
  <div class="min-h-dvh bg-white text-slate-950 dark:bg-slate-950 dark:text-slate-50">
    <SiteHeader />
    <main>
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>

