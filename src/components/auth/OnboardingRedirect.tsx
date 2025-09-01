'use client'

import { useOnboarding } from '@/hooks/useOnboarding'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

interface OnboardingRedirectProps {
  children: React.ReactNode
}

export function OnboardingRedirect({ children }: OnboardingRedirectProps) {
  const { hasCompletedOnboarding, isLoading, isAuthenticated } = useOnboarding()
  const router = useRouter()

  console.log('OnboardingRedirect: Render with:', { hasCompletedOnboarding, isLoading, isAuthenticated })

  useEffect(() => {
    console.log('OnboardingRedirect: useEffect triggered with:', { hasCompletedOnboarding, isLoading, isAuthenticated })
    
    if (!isLoading && isAuthenticated && hasCompletedOnboarding === true) {
      console.log('OnboardingRedirect: Redirecting to dashboard - onboarding already completed')
      // Si el usuario ya ha completado el onboarding, redirigir al dashboard
      router.push('/dashboard')
    }
  }, [hasCompletedOnboarding, isLoading, isAuthenticated, router])

  // Mostrar loading mientras se verifica el estado
  if (isLoading) {
    console.log('OnboardingRedirect: Showing loading state')
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-700">Verificando tu perfil...</p>
        </div>
      </div>
    )
  }

  // Si no está autenticado, no mostrar nada
  if (!isAuthenticated) {
    console.log('OnboardingRedirect: Not authenticated, showing nothing')
    return null
  }

  // Si ya ha completado el onboarding, no mostrar nada (se redirigirá)
  if (hasCompletedOnboarding === true) {
    console.log('OnboardingRedirect: Onboarding completed, showing nothing')
    return null
  }

  // Si no ha completado el onboarding, mostrar el contenido
  console.log('OnboardingRedirect: Onboarding not completed, showing children')
  return <>{children}</>
} 