'use client'

import { useUserValidation } from '@/hooks/useUserValidation'
import { useEffect } from 'react'

interface UserValidationProviderProps {
  children: React.ReactNode
}

export function UserValidationProvider({ children }: UserValidationProviderProps) {
  const { isValidating, isValid, forceSignOut } = useUserValidation()

  useEffect(() => {
    // Si la validación falla, forzar el cierre de sesión
    if (!isValidating && !isValid) {
      console.log('🔄 Usuario no válido, cerrando sesión...')
      forceSignOut()
    }
  }, [isValidating, isValid, forceSignOut])

  // Mostrar loading mientras valida
  if (isValidating) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Validando usuario...</p>
        </div>
      </div>
    )
  }

  // Si no es válido, no mostrar nada (se está cerrando sesión)
  if (!isValid) {
    return null
  }

  // Si es válido, mostrar los children
  return <>{children}</>
} 