import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  modules: ['nuxt-auth-utils'],
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap' },
      ],
    },
  },
  runtimeConfig: {
    oauth: {
      oidc: {
        // Overridden by NUXT_OAUTH_OIDC_OPENID_CONFIG
        openidConfig: 'https://stubidp.cerberauth.com/.well-known/openid-configuration',
      },
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
})
