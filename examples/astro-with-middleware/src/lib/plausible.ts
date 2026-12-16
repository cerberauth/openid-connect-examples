import { init } from '@plausible-analytics/tracker'

// Privacy-friendly analytics by Plausible (https://plausible.io).
// All the examples report to one shared site, the `example` property tells them apart.
// The tracker relies on browser APIs: only call this function on the client.
let initialized = false

export function initPlausible() {
  // `init` throws when it is called twice (e.g. React Strict Mode in development).
  if (initialized) return
  initialized = true

  init({
    domain: 'openid-connect-examples.cerberauth.com',
    endpoint: 'https://a.cerberauth.com/api/event',
    outboundLinks: true,
    customProperties: { example: 'astro-with-middleware' },
    // Events are ignored on localhost: keep the development console quiet.
    logging: false,
  })
}
