'use client'

import { useSession } from 'next-auth/react'
import { useEffect, useState } from 'react'

export function useOnboarding() {
  const { data: session, status } = useSession()
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState<boolean | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const checkOnboardingStatus = async () => {
      console.log('useOnboarding: Checking status, session:', session, 'status:', status)
      
      if (status === 'loading') {
        console.log('useOnboarding: Still loading...')
        return
      }
      
      if (!session?.user) {
        console.log('useOnboarding: No session, setting to null')
        setHasCompletedOnboarding(null)
        setIsLoading(false)
        return
      }

      try {
        console.log('useOnboarding: Fetching onboarding status...')
        // Verificar si el usuario tiene un perfil completo
        const response = await fetch('/api/user/onboarding-status')
        if (response.ok) {
          const data = await response.json()
          console.log('useOnboarding: Response data:', data)
          setHasCompletedOnboarding(data.hasCompletedOnboarding)
        } else {
          console.log('useOnboarding: Response not ok, status:', response.status)
          // Si hay error, asumir que no ha completado el onboarding
          setHasCompletedOnboarding(false)
        }
      } catch (error) {
        console.error('useOnboarding: Error checking onboarding status:', error)
        setHasCompletedOnboarding(false)
      } finally {
        setIsLoading(false)
      }
    }

    checkOnboardingStatus()
  }, [session, status])

  const result = {
    hasCompletedOnboarding,
    isLoading,
    isAuthenticated: !!session?.user
  }
  
  console.log('useOnboarding: Returning result:', result)
  return result
} 