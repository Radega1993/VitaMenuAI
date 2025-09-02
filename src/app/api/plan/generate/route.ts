import { authOptions } from '@/lib/auth-config'
import { weeklyPlanService } from '@/server/services/weeklyPlanService'
import { getServerSession } from 'next-auth'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    // Verificar autenticación
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    // Generar plan manualmente
    const plan = await weeklyPlanService.createPlanForCurrentWeek(session.user.id)

    return NextResponse.json({ 
      success: true, 
      plan,
      message: 'Plan generado exitosamente'
    })
  } catch (error) {
    console.error('Error en API /api/plan/generate:', error)
    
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