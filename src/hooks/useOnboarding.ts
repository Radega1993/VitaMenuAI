'use client'

import { signOut, useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export function useOnboarding() {
  const { data: session, status } = useSession()
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState<boolean | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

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
        
        // Primero validar que el usuario existe en la base de datos
        const validationResponse = await fetch('/api/user/validate', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ userId: session.user.id }),
        })

        if (!validationResponse.ok) {
          console.error('useOnboarding: User validation failed, signing out')
          await signOut({ redirect: false })
          router.push('/')
          return
        }

        // Si la validación pasa, verificar el estado del onboarding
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
  }, [session, status, router])

  const result = {
    hasCompletedOnboarding,
    isLoading,
    isAuthenticated: !!session?.user
  }
  
  console.log('useOnboarding: Returning result:', result)
  return result
} 