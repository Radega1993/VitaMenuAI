import { authOptions } from '@/lib/auth-config'
import { prisma } from '@/server/db/prisma'
import { weeklyPlanService } from '@/server/services/weeklyPlanService'
import { getServerSession } from 'next-auth'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    // Verificar autenticación
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    // Verificar que el usuario existe en la base de datos
    const userExists = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { id: true, email: true }
    })
    
    if (!userExists) {
      console.error('❌ Plan API: User not found in database:', session.user.id)
      return NextResponse.json({ 
        error: 'Usuario no encontrado en la base de datos',
        shouldSignOut: true,
        message: 'La sesión debe ser eliminada'
      }, { status: 404 })
    }

    // Obtener plan actual
    const plan = await weeklyPlanService.getCurrentPlan(session.user.id)

    return NextResponse.json({ 
      success: true, 
      plan,
      message: 'Plan cargado exitosamente'
    })
  } catch (error) {
    console.error('Error en API /api/plan/current:', error)
    
    if (error instanceof Error && error.message.includes('Usuario no encontrado')) {
      return NextResponse.json({ 
        error: 'Usuario no encontrado',
        shouldSignOut: true,
        message: 'La sesión debe ser eliminada'
      }, { status: 404 })
    }
    
    if (error instanceof Error && error.message.includes('Perfil de usuario incompleto')) {
      return NextResponse.json({ 
        error: 'Perfil incompleto', 
        message: 'Complete el onboarding para generar su plan nutricional',
        requiresOnboarding: true
      }, { status: 400 })
    }

    return NextResponse.json({ 
      error: 'Error interno del servidor',
      message: error instanceof Error ? error.message : 'Error desconocido'
    }, { status: 500 })
  }
} 