import { prisma } from '@/server/db/prisma'
import { weeklyPlanService } from '@/server/services/weeklyPlanService'
import { NextRequest, NextResponse } from 'next/server'

// Verificar que la solicitud viene de Vercel Cron
function isValidCronRequest(request: NextRequest): boolean {
  const authHeader = request.headers.get('authorization')
  return authHeader === `Bearer ${process.env.CRON_SECRET}`
}

export async function GET(request: NextRequest) {
  try {
    // Verificar que es una solicitud válida de cron
    if (!isValidCronRequest(request)) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    console.log('🕐 Iniciando generación automática de planes semanales...')
    
    // Obtener todos los usuarios con perfiles completos
    const users = await prisma.user.findMany({
      where: {
        profile: {
          isNot: null
        }
      },
      include: {
        profile: true
      }
    })

    console.log(`📊 Encontrados ${users.length} usuarios con perfiles completos`)

    const results = {
      total: users.length,
      success: 0,
      errors: 0,
      details: [] as any[]
    }

    // Procesar cada usuario
    for (const user of users) {
      try {
        console.log(`👤 Procesando usuario: ${user.email}`)
        
        // Verificar si necesita un nuevo plan
        const now = new Date()
        const weekStart = getWeekStart(now)
        
        const existingPlan = await prisma.weeklyPlan.findUnique({
          where: {
            userId_weekStartDate: {
              userId: user.id,
              weekStartDate: weekStart
            }
          }
        })

        if (existingPlan) {
          console.log(`✅ Usuario ${user.email} ya tiene plan para esta semana`)
          results.details.push({
            user: user.email,
            status: 'skipped',
            reason: 'Plan ya existe'
          })
          continue
        }

        // Generar nuevo plan
        const plan = await weeklyPlanService.createPlanForCurrentWeek(user.id)
        
        console.log(`✅ Plan generado exitosamente para ${user.email}`)
        results.success++
        results.details.push({
          user: user.email,
          status: 'success',
          planId: plan.id
        })

      } catch (error) {
        console.error(`❌ Error generando plan para ${user.email}:`, error)
        results.errors++
        results.details.push({
          user: user.email,
          status: 'error',
          error: error instanceof Error ? error.message : 'Error desconocido'
        })
      }
    }

    console.log(`🎯 Generación completada: ${results.success} exitosos, ${results.errors} errores`)

    return NextResponse.json({
      success: true,
      message: 'Generación automática de planes completada',
      results,
      timestamp: new Date().toISOString()
    })

  } catch (error) {
    console.error('❌ Error en cron job de generación de planes:', error)
    
    return NextResponse.json({
      error: 'Error interno del servidor',
      message: error instanceof Error ? error.message : 'Error desconocido',
      timestamp: new Date().toISOString()
    }, { status: 500 })
  }
}

// Función auxiliar para obtener el inicio de la semana
function getWeekStart(date: Date): Date {
  const d = new Date(date)
  const day = d.getDay()
  const diff = d.getDate() - day + (day === 0 ? -6 : 1) // Ajustar para que lunes sea 1
  return new Date(d.setDate(diff))
} 