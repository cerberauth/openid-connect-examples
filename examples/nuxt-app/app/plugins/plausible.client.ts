import { init } from '@plausible-analytics/tracker'

// Privacy-friendly analytics by Plausible (https://plausible.io).
// The `.client` suffix makes Nuxt run this plugin in the browser only, as the tracker relies on browser APIs.
// All the examples report to one shared site, the `example` property tells them apart.
export default defineNuxtPlugin(() => {
  init({
    domain: 'openid-connect-examples.cerberauth.com',
    endpoint: 'https://a.cerberauth.com/api/event',
    outboundLinks: true,
    customProperties: { example: 'nuxt-app' },
    // Events are ignored on localhost: keep the development console quiet.
    logging: false,
  })
})
