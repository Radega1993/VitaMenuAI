'use client'

import { signOut, useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export function useUserValidation() {
  const { data: session, status } = useSession()
  const [isValidating, setIsValidating] = useState(true)
  const [isValid, setIsValid] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const validateUser = async () => {
      if (status === 'loading') {
        return
      }

      if (!session?.user?.id) {
        setIsValidating(false)
        setIsValid(false)
        return
      }

      try {
        // Verificar que el usuario existe en la base de datos
        const response = await fetch('/api/user/validate', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ userId: session.user.id }),
        })

        if (response.ok) {
          setIsValid(true)
        } else {
          // Usuario no encontrado, eliminar sesión
          console.error('❌ Usuario no encontrado en base de datos, eliminando sesión')
          await signOut({ redirect: false })
          router.push('/')
        }
      } catch (error) {
        console.error('❌ Error validando usuario:', error)
        // En caso de error, eliminar sesión por seguridad
        await signOut({ redirect: false })
        router.push('/')
      } finally {
        setIsValidating(false)
      }
    }

    validateUser()
  }, [session, status, router])

  const forceSignOut = async () => {
    await signOut({ redirect: false })
    router.push('/')
  }

  return {
    isValidating,
    isValid,
    session,
    status,
    forceSignOut
  }
} 