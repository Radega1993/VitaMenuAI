'use client'

import { useOnboarding } from '@/hooks/useOnboarding'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

interface OnboardingGuardProps {
  children: React.ReactNode
}

export function OnboardingGuard({ children }: OnboardingGuardProps) {
  const { hasCompletedOnboarding, isLoading, isAuthenticated } = useOnboarding()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && isAuthenticated && hasCompletedOnboarding === false) {
      // Si el usuario está autenticado pero no ha completado el onboarding,
      // redirigir al onboarding
      router.push('/onboarding')
    }
  }, [hasCompletedOnboarding, isLoading, isAuthenticated, router])

  // Mostrar loading mientras se verifica el estado
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Verificando tu perfil...</p>
        </div>
      </div>
    )
  }

  // Si no está autenticado, no mostrar nada (el middleware se encargará)
  if (!isAuthenticated) {
    return null
  }

  // Si no ha completado el onboarding, no mostrar nada (se redirigirá)
  if (hasCompletedOnboarding === false) {
    return null
  }

  // Si ha completado el onboarding, mostrar el contenido
  return <>{children}</>
} 