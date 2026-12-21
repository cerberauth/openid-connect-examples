import { Link, Script, ViteClient } from 'vite-ssr-components/hono'

import type { User } from '../lib/oidc'

type Props = {
  user?: User
}

const buttonClassName = 'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] h-10 px-4 py-2 bg-primary text-primary-foreground font-semibold hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25'

export const HomePage = ({ user }: Props) => {
  const isAuthenticated = !!user

  return (
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" />

        <ViteClient />
        <Link href="/src/style.css" rel="stylesheet" />
        <Script src="/src/client.ts" />

        <link rel="canonical" href="https://hono-app-oidc.cerberauth.workers.dev/" />
        <title>Hono App Example using OpenID Connect</title>
      </head>

      <body>
        <div className="bg-surface min-h-screen">
          <main role="main" className="flex flex-col items-center justify-center h-5/6 space-y-8 text-center px-4 py-16 lg:pt-32 md:pt-16 sm:pt-8">
            <h1 className="mt-4 text-headline-lg sm:text-display-lg font-bold tracking-display text-fg xl:max-w-[43.5rem]">
              Hono App Example using OpenID Connect
            </h1>
            <div className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm max-w-lg">
              <div className="px-6 flex flex-col items-center space-y-8 text-center">
                <p className="text-lg text-on-surface-variant">
                  This example demonstrates how to authenticate users in an Hono Application using OpenID Connect Protocol.
                </p>
                {isAuthenticated ? (
                  <a
                    data-testid="logout-button"
                    className={buttonClassName}
                    href="/auth/logout"
                  >
                    Logout
                  </a>
                ) : (
                  <a
                    data-testid="login-button"
                    className={buttonClassName}
                    href="/auth/login"
                  >
                    Login with StubIdP
                  </a>
                )}
              </div>
            </div>
            <p className="mt-4 max-w-lg text-on-surface-variant">
              If you want to checkout out how to implement OpenID Connect in your Hono app, take a look at the <a className="text-primary" href="https://github.com/cerberauth/openid-connect-examples/tree/main/examples/hono-app">source code</a>.
            </p>
          </main>

          <footer className="text-center py-4">
            <p className="text-sm text-on-surface-variant">
              Proudly part of <a className="text-primary" href="https://www.cerberauth.com">CerberAuth</a> community.
            </p>
          </footer>
        </div>
      </body>
    </html>
  )
}
