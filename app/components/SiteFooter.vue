<template>
  <footer class="border-t border-slate-200/60 dark:border-slate-800/60">
    <UContainer class="py-10">
      <div class="grid gap-8 md:grid-cols-2">
        <div class="space-y-3">
          <div class="flex items-center gap-2 font-semibold">
            <span class="inline-flex size-6 items-center justify-center rounded-md bg-emerald-500/10 text-emerald-500 text-xs font-semibold">
              Me
            </span>
            <span>MePatner</span>
          </div>
          <p class="text-sm text-slate-600 dark:text-slate-300">
            Security, DevOps, and AI automation for Kenyan teams—practical systems that reduce risk, save time, and help you scale.
          </p>
        </div>

        <div class="grid gap-3 text-sm md:justify-self-end">
          <div class="text-slate-600 dark:text-slate-300">Get in touch</div>
          <div class="flex flex-col gap-1">
            <a class="hover:underline" href="mailto:cloudkaberere@gmail.com">cloudkaberere@gmail.com</a>
            <a class="hover:underline" href="tel:+254768404054">+254 768 404 054</a>
          </div>
          <div class="text-xs text-slate-600 dark:text-slate-300">
            © {{ new Date().getFullYear() }} MePatner. All rights reserved.
          </div>
        </div>
      </div>
    </UContainer>
  </footer>
</template>

