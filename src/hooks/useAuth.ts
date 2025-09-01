'use client'

import { signIn, signOut, useSession } from 'next-auth/react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'

export function useAuth() {
    const { data: session, status } = useSession()
    const router = useRouter()
    const searchParams = useSearchParams()
    const [isLoading, setIsLoading] = useState(false)

    const login = async (email: string, password: string) => {
        setIsLoading(true)
        try {
            const result = await signIn('credentials', {
                email,
                password,
                redirect: false,
            })

            if (result?.error) {
                throw new Error(result.error)
            }

            if (result?.ok) {
                // Obtener la URL de callback o redirigir al dashboard por defecto
                const callbackUrl = searchParams.get('callbackUrl') || '/dashboard'
                console.log('Login exitoso, redirigiendo a:', callbackUrl)
                
                // Usar window.location para evitar problemas de redirección
                window.location.href = callbackUrl
            }
        } catch (error) {
            throw error
        } finally {
            setIsLoading(false)
        }
    }

    const loginWithGoogle = async () => {
        setIsLoading(true)
        try {
            const callbackUrl = searchParams.get('callbackUrl') || '/dashboard'
            await signIn('google', { callbackUrl })
        } catch (error) {
            throw error
        } finally {
            setIsLoading(false)
        }
    }

    const logout = async () => {
        setIsLoading(true)
        try {
            // Limpiar cualquier estado local antes del logout
            setIsLoading(false)
            
            // Hacer logout con NextAuth
            await signOut({ 
                redirect: false,
                callbackUrl: '/'
            })
            
            // Limpiar cualquier estado persistente
            localStorage.removeItem('auth-token')
            sessionStorage.clear()
            
            // Redirigir a la página principal
            router.push('/')
        } catch (error) {
            console.error('Error en logout:', error)
            // En caso de error, intentar redirigir de todas formas
            router.push('/')
        } finally {
            setIsLoading(false)
        }
    }

    // Redirigir automáticamente si el usuario está autenticado y está en la página de login
    useEffect(() => {
        if (status === 'authenticated' && session?.user) {
            const callbackUrl = searchParams.get('callbackUrl')
            console.log('Usuario autenticado, callbackUrl:', callbackUrl)
            
            // Solo redirigir si no estamos ya en la página de login
            if (window.location.pathname === '/auth/signin' || window.location.pathname === '/auth/signup') {
                // Limpiar callbackUrl problemático
                if (callbackUrl && (callbackUrl === '/' || callbackUrl.includes('auth'))) {
                    console.log('CallbackUrl problemático detectado, redirigiendo al dashboard')
                    router.push('/dashboard')
                } else if (callbackUrl && callbackUrl !== '/auth/signin' && callbackUrl !== '/auth/signup') {
                    console.log('Redirigiendo a callbackUrl válido:', callbackUrl)
                    router.push(callbackUrl)
                } else {
                    console.log('Redirigiendo al dashboard desde auth')
                    router.push('/dashboard')
                }
            }
        }
    }, [status, session, searchParams, router])

    return {
        session,
        status,
        isLoading,
        login,
        loginWithGoogle,
        logout,
        isAuthenticated: !!session,
        user: session?.user,
    }
} 