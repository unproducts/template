// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  future: {
    compatibilityVersion: 4,
  },
  app: {
    head: {
      htmlAttrs: {
        'data-mode': 'light',
        lang: 'en',
      },
    },
  },
  ssr: false,
  imports: {
    dirs: ['coladas'],
  },
  routeRules: {
    '/login': { appMiddleware: 'guest-only' },
    '/signup': { appMiddleware: 'guest-only' },
    '/': { appMiddleware: 'authenticated-only' },
  },
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/google-fonts',
    // 'shadcn-nuxt' // TODO: remove this once shadcn-nuxt is released further.
    './modules/shad-corrector',
    '@peterbud/nuxt-query',
  ],
  nuxtQuery: {
    autoImports: ['useQuery', 'useMutation', 'useQueryClient'],
  },
  tailwindcss: {
    cssPath: ['~/assets/tailwind.css', { injectPosition: 'first' }],
  },
  googleFonts: {
    families: {
      Poppins: ['300', '400', '500', '600', '700', '800', '900'],
    },
  },
  shadcn: {
    prefix: 'Shad',
    componentDir: './app/components/Ui',
  },
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
});
