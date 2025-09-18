'use client'

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { LocalUser, LocalSession } from './session'

interface SessionContextType {
  session: LocalSession | null
  user: LocalUser | null
  status: 'loading' | 'authenticated' | 'unauthenticated'
}

const SessionContext = createContext<SessionContextType>({
  session: null,
  user: null,
  status: 'loading',
})

export function SessionProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<LocalSession | null>(null)
  const [status, setStatus] = useState<'loading' | 'authenticated' | 'unauthenticated'>('loading')

  useEffect(() => {
    const fetchSession = async () => {
      try {
        const response = await fetch('/api/session')
        if (response.ok) {
          const sessionData = await response.json()
          setSession(sessionData)
          setStatus('authenticated')
        } else {
          setSession(null)
          setStatus('unauthenticated')
        }
      } catch (error) {
        console.error('Failed to fetch session:', error)
        setSession(null)
        setStatus('unauthenticated')
      }
    }

    fetchSession()
  }, [])

  const user = session?.user || null

  const contextValue = {
    session,
    user,
    status
  }

  return React.createElement(
    SessionContext.Provider,
    { value: contextValue },
    children
  )
}

export function useSession() {
  const context = useContext(SessionContext)
  if (context === undefined) {
    throw new Error('useSession must be used within a SessionProvider')
  }
  return context
}

// For compatibility with NextAuth
export { SessionProvider as default }