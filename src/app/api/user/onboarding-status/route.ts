import { authOptions } from '@/lib/auth-config'
import { prisma } from '@/server/db/prisma'
import { getServerSession } from 'next-auth'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    // Buscar el perfil del usuario
    const profile = await prisma.profile.findUnique({
      where: { userId: session.user.id }
    })

    // Verificar si el usuario ha completado el onboarding
    // Consideramos que está completo si tiene los campos básicos llenos
    const hasCompletedOnboarding = profile && (
      profile.birthdate &&
      profile.sex &&
      profile.heightCm &&
      profile.weightKg &&
      profile.activityLevel &&
      profile.primaryGoal &&
      profile.dietStyle &&
      profile.maxTimePerMeal &&
      profile.skillLevel &&
      profile.gdprConsent
    )

    return NextResponse.json({
      hasCompletedOnboarding: !!hasCompletedOnboarding,
      profile: profile || null
    })

  } catch (error) {
    console.error('Error checking onboarding status:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
} 