import { authOptions } from '@/lib/auth-config'
import { prisma } from '@/server/db/prisma'
import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'

// Obtener la sesión actual del usuario
export async function getCurrentUser() {
    const session = await getServerSession(authOptions)
    return session?.user || null
}

// Obtener el perfil completo del usuario actual
export async function getCurrentUserProfile() {
    const user = await getCurrentUser()
    if (!user) return null

    const profile = await prisma.profile.findUnique({
        where: { userId: user.id }
    })

    return profile
}

// Requerir autenticación
export async function requireAuth() {
    const user = await getCurrentUser()
    if (!user) {
        redirect('/auth/signin')
    }
    return user
}

// Requerir perfil completo
export async function requireProfile() {
    const user = await requireAuth()
    const profile = await getCurrentUserProfile()

    if (!profile) {
        redirect('/onboarding')
    }

    return { user, profile }
}

// Verificar si el usuario ha completado el onboarding
export async function hasCompletedOnboarding(userId: string) {
    const profile = await prisma.profile.findUnique({
        where: { userId }
    })

    return !!profile
}

// Verificar si el usuario tiene suscripción activa
export async function hasActiveSubscription(userId: string) {
  await prisma.subscription.findUnique({
    where: { userId }
  })
  
  // Para MVP, todos los usuarios tienen acceso
  return true
}

// Rate limiting helper
export function createRateLimit(maxRequests: number, windowMs: number) {
    const requests = new Map<string, { count: number; resetTime: number }>()

    return function checkRateLimit(identifier: string): boolean {
        const now = Date.now()
        const userRequests = requests.get(identifier)

        if (!userRequests || now > userRequests.resetTime) {
            requests.set(identifier, { count: 1, resetTime: now + windowMs })
            return true
        }

        if (userRequests.count >= maxRequests) {
            return false
        }

        userRequests.count++
        return true
    }
}

// CSRF protection helper
export function validateCSRFToken(token: string, sessionToken: string): boolean {
    // Simple CSRF validation - in production use a more robust solution
    return token === sessionToken
}

// Permission checks
export function canAccessPlan(userId: string, planUserId: string): boolean {
  return userId === planUserId
}

export function canModifyPlan(userId: string, planUserId: string): boolean {
  return userId === planUserId
}

export function canViewRecipe(_userId: string, _recipeId: string): boolean {
  // For MVP, all authenticated users can view recipes
  return true
}

// User role helpers
export function isAdmin(_userId: string): boolean {
  // For MVP, no admin role
  return false
}

export function isPremium(_userId: string): boolean {
  // For MVP, all users are premium
  return true
} 