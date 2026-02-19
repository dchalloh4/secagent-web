// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  future: {
    compatibilityVersion: 4,
  },
  css: ['~/assets/css/main.css'],
  modules: [
    '@nuxt/ui',
    '@vueuse/nuxt',
    'nuxt-swiper',
    '@nuxt/icon'
  ],
  vite: {
    css: {
      preprocessorOptions: {}
    }
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true }
})