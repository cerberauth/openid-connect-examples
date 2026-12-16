'use client'

import { useEffect } from 'react'

import { initPlausible } from '@/lib/plausible'

// The tracker relies on browser APIs: it is initialised on the client, once, from the root layout.
export function Plausible() {
  useEffect(() => {
    initPlausible()
  }, [])

  return null
}
