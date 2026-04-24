// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  devtools: { enabled: false },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      title: 'Terminuxt',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Terminuxt is a terminal-style web platform for API operations and command-driven workflows.' },
        { name: 'application-name', content: 'Terminuxt' },
        { name: 'apple-mobile-web-app-title', content: 'Terminuxt' },
        { property: 'og:title', content: 'Terminuxt' },
        { property: 'og:site_name', content: 'Terminuxt' },
        { property: 'og:description', content: 'A command-first web platform for API interactions and automation workflows.' },
        { name: 'twitter:card', content: 'summary' },
        { name: 'twitter:title', content: 'Terminuxt' },
        { name: 'twitter:description', content: 'A command-first web platform for API interactions and automation workflows.' }
      ]
    }
  }
})