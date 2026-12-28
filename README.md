# OpenID Connect Examples / Demo

This repository contains a collection of OpenID Connect examples. Check out the examples below to see how to integrate OpenID Connect with your application.

You can use the examples as a starting point for your own project or as a reference to understand how OpenID Connect works.

## Examples

- [Angular SPA](./examples/angular-spa/README.md)
- [Astro SSG](./examples/astro-app/README.md)
- [Astro SSR](./examples/astro-with-middleware/README.md)
- [Next.js Application](./examples/nextjs-app/README.md)
- [Nuxt Application](./examples/nuxt-app/README.md)
- [React SPA](./examples/react-spa/README.md)
- [React SPA with Baffao (Backend For Frontend)](./examples/react-spa-baffao/README.md)
- [TanStack Start App](./examples/tanstack-start-app/README.md)
- [Vue.js SPA](./examples/vue-spa/README.md)
- [Hono](./examples/hono-app/README.md)

## Analytics

The hosted examples use [Plausible](https://plausible.io), a cookie-free and privacy-friendly analytics service, through the official [`@plausible-analytics/tracker`](https://www.npmjs.com/package/@plausible-analytics/tracker) package. All the examples report to the same Plausible site and an `example` property identifies each of them. Events are never sent from `localhost`.

If you reuse an example as a starting point, remove the Plausible initialization (the `plausible` file or plugin of the example) and the `@plausible-analytics/tracker` dependency.

## License

This project is licensed under the Creative Commons Zero v1.0 Universal license. See the [LICENSE](./LICENSE) file for more information.
