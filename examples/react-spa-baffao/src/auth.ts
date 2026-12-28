import { useEffect, useState } from 'react'
import { createClient, type Session } from '@cerberauth/baffao'

// There is no issuer, client ID or token here: Baffao is the OAuth client, not the browser.
// The defaults match the server configuration (`/baffao`, `/api` and the CSRF header).
export const baffao = createClient()

export function useSession() {
  const [session, setSession] = useState<Session>()
  const [error, setError] = useState<string>()

  useEffect(() => {
    baffao.checkSession()
      .then(setSession)
      .catch((error: unknown) => setError(String(error)))
  }, [])

  return { session, error }
}
