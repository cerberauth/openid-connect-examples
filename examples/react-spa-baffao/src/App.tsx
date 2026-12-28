import { useState } from 'react'
import { Button, Card, CardContent } from '@cerberauth/ui'
import { baffao, useSession } from './auth'

function Profile({ claims }: { claims: Record<string, unknown> }) {
  const [response, setResponse] = useState<string>()

  // Baffao adds the access token on the way to the API. Here the API is the UserInfo endpoint of the provider.
  const callApi = async () => {
    const res = await baffao.fetch('/userinfo')
    // 401: the session is over, sign in again.
    if (res.status === 401) return baffao.login()
    setResponse(res.ok ? JSON.stringify(await res.json(), null, 2) : `The API answered ${res.status}`)
  }

  return (
    <>
      <p className="text-on-surface-variant">
        Signed in as <strong data-testid="subject">{String(claims.sub)}</strong>
      </p>
      <Button data-testid="api-button" variant="outline" onClick={callApi}>
        Call the API
      </Button>
      {response && (
        <pre data-testid="api-response" className="w-full overflow-x-auto text-left text-sm">{response}</pre>
      )}
      <Button data-testid="logout-button" onClick={() => baffao.logout()}>
        Logout
      </Button>
    </>
  )
}

export function App() {
  const { session, error } = useSession()

  return (
    <div className="bg-surface min-h-screen">
      <main className="flex flex-col items-center space-y-8 text-center px-4 py-16">
        <h1 className="text-headline-lg sm:text-display-lg font-bold tracking-display text-fg max-w-2xl">
          React SPA Example using OpenID Connect and Baffao
        </h1>
        <Card className="w-full max-w-lg">
          <CardContent className="flex flex-col items-center space-y-8 text-center">
            <p className="text-lg text-on-surface-variant">
              The Backend For Frontend pattern: Baffao keeps the OAuth tokens on the server, the browser only gets an HttpOnly cookie.
            </p>
            {error && <p role="alert">Cannot reach Baffao: {error}</p>}
            {session?.authenticated && <Profile claims={session.claims} />}
            {session?.authenticated === false && (
              <Button data-testid="login-button" onClick={() => baffao.login()}>
                Login with StubIdP
              </Button>
            )}
          </CardContent>
        </Card>
        <p className="max-w-lg text-on-surface-variant">
          Take a look at the <a className="text-primary" href="https://github.com/cerberauth/openid-connect-examples/tree/main/examples/react-spa-baffao">source code</a>.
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
