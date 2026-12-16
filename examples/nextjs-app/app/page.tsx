'use client'

import { useSession, signOut, signIn } from 'next-auth/react'
import { Button, Card, CardContent } from '@cerberauth/ui'

export default function Home() {
  const session = useSession()
  const user = session.data?.user
  const isAuthenticated = !!user

  return (
    <div className="bg-surface min-h-screen">
      <main role="main" className="flex flex-col items-center justify-center h-5/6 space-y-8 text-center px-4 py-16 lg:pt-32 md:pt-16 sm:pt-8">
        <h1 className="mt-4 text-headline-lg sm:text-display-lg font-bold tracking-display text-fg xl:max-w-[43.5rem]">
          Next.js Application Example using OpenID Connect
        </h1>
        <Card className="max-w-lg">
          <CardContent className="flex flex-col items-center space-y-8 text-center">
            <p className="text-lg text-on-surface-variant">
              This example demonstrates how to authenticate users in a Next.js Application using OpenID Connect Protocol.
            </p>
            {isAuthenticated ? (
              <Button data-testid="logout-button" onClick={() => signOut()}>
                Logout
              </Button>
            ) : (
              <Button data-testid="login-button" onClick={() => signIn('stubidp')}>
                Login with StubIdP
              </Button>
            )}
          </CardContent>
        </Card>
        <p className="mt-4 max-w-lg text-on-surface-variant">
          If you want to checkout out how to implement OpenID Connect in your Next.js app, take a look at the <a className="text-primary" href="https://github.com/cerberauth/openid-connect-examples/tree/main/examples/nextjs-app">source code</a>.
        </p>
      </main>

      <footer className="text-center py-4">
        <p className="text-sm text-on-surface-variant">
          Proudly part of <a className="text-primary" href="https://www.cerberauth.com">CerberAuth</a> community.
        </p>
      </footer>
    </div>
  )
}
