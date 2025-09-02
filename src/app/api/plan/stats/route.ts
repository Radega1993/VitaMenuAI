import { authOptions } from '@/lib/auth-config'
import { weeklyPlanService } from '@/server/services/weeklyPlanService'
import { getServerSession } from 'next-auth'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    // Verificar autenticación
    const session = await getServerSession(authOptions)
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    // Obtener estadísticas
    const stats = await weeklyPlanService.getUserStats(session.user.id)

    return NextResponse.json({ 
      success: true, 
      stats,
      message: 'Estadísticas cargadas exitosamente'
    })
  } catch (error) {
    console.error('Error en API /api/plan/stats:', error)
    
    return NextResponse.json({ 
      error: 'Error interno del servidor',
      message: error instanceof Error ? error.message : 'Error desconocido'
    }, { status: 500 })
  }
} 