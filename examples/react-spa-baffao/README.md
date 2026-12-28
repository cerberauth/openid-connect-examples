# React SPA (Single Page App) using a Backend For Frontend with Baffao

This project demonstrates how to sign in users of a React SPA without giving any OAuth token to the browser. [Baffao](https://github.com/cerberauth/baffao) is the OAuth client: it runs the Authorization Code Flow with PKCE, keeps the tokens on the server and gives the browser an `HttpOnly` cookie. This is the Backend For Frontend (BFF) pattern of [RFC 10017](https://www.rfc-editor.org/rfc/rfc10017.html).

Compare it with the [React SPA](../react-spa/README.md) example, where the browser holds the tokens.

Disclaimer: This project is for educational purposes only and should not be used in production without proper security review and testing.

## How it works

```
Browser ── session cookie ──> Baffao ── access token ──> API
                                 │
                                 └── Authorization Code Flow ──> OpenID Connect provider
```

- Baffao serves the built React app, so the app and Baffao share one origin.
- Baffao sends a `Content-Security-Policy` with the app. [`baffao.json`](./baffao.json) relaxes its default for inline styles only, because `@cerberauth/ui` injects some. Scripts must come from the app itself.
- [`src/auth.ts`](./src/auth.ts) uses [`@cerberauth/baffao`](https://www.npmjs.com/package/@cerberauth/baffao) to read the session, sign in, sign out and call APIs. The app has no issuer, client ID or token.
- [`baffao.json`](./baffao.json) configures the provider and the APIs that Baffao forwards requests to. In this example, `/baffao/api/userinfo` goes to the UserInfo endpoint of the provider, which requires an access token.

## Prerequisites

- Docker with Docker Compose
- Node.js, only to work on the React app

## Getting Started

1. Clone the repository:

  ```bash
  git clone https://github.com/cerberauth/openid-connect-examples.git
  cd openid-connect-examples/examples/react-spa-baffao
  ```

2. Start Baffao and a local [stubIdP](https://stubidp.cerberauth.com/):

  ```bash
  docker compose up --build
  ```

3. Open `http://localhost:4010/`, click on "Login", then on "Call the API". StubIdP approves the login without asking for anything.

The published Baffao image collects anonymous usage data. Set `DO_NOT_TRACK=1` to opt out.

## Development

To get hot reloading, start the services for the origin of the Vite dev server, then start Vite:

```bash
APP_ORIGIN=http://localhost:5173 docker compose up --build -d
npm ci
npm run dev
```

Open `http://localhost:5173/`. Vite forwards the `/baffao` requests to Baffao.

## Use your own OpenID Connect provider

1. Register a **confidential** client with the redirect URI `https://<your-origin>/baffao/auth/callback`.
2. In `baffao.json`, set `oauth.issuer`, `oauth.client_id`, the redirect URIs and the routes of your APIs.
3. Give the client secret to Baffao in `BAFFAO_CLIENT_SECRET`, and remove the `BAFFAO__OAUTH__*` overrides of `docker-compose.yml`.

## Before going to production

The configuration of this example is made for `http://localhost`. In production:

- Serve Baffao over HTTPS, and remove `dev_mode` and the `session` section to get the secure cookie defaults.
- Set `BAFFAO_ENCRYPTION_KEYS`, and use Redis or PostgreSQL storage: sessions are kept in memory by default.

See the [Baffao documentation](https://www.cerberauth.com/docs/baffao/) for the details.

## Additional Resources

- [Baffao](https://github.com/cerberauth/baffao)
- [OAuth 2.0 for Browser-Based Applications](https://www.rfc-editor.org/rfc/rfc10017.html)
- [Awesome OpenID Connect](https://github.com/cerberauth/awesome-openid-connect)
- [React](https://react.dev/)
