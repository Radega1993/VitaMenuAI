#!/usr/bin/env node

/**
 * Script de monitoreo continuo para detectar bucles
 * Monitorea la actividad del usuario problemático
 */

import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()
const PROBLEMATIC_USER_ID = 'cmf2eija20002kfeariaukoyv'

async function monitorUser() {
    console.log('👁️ MONITOREO ACTIVO - Usuario:', PROBLEMATIC_USER_ID)
    console.log('Presiona Ctrl+C para detener')
    console.log('')

    let lastCheck = Date.now()
    let lastPlanCount = 0

    while (true) {
        try {
            // Verificar planes recientes
            const recentPlans = await prisma.weeklyPlan.findMany({
                where: {
                    userId: PROBLEMATIC_USER_ID,
                    createdAt: {
                        gte: new Date(Date.now() - 5 * 60 * 1000) // Últimos 5 minutos
                    }
                },
                orderBy: { createdAt: 'desc' }
            })

            const currentTime = new Date().toLocaleTimeString()
            const planCount = recentPlans.length

            if (planCount > lastPlanCount) {
                console.log(`🚨 ALERTA ${currentTime}: ${planCount} planes creados en los últimos 5 minutos!`)
                
                // Mostrar detalles de los planes más recientes
                recentPlans.slice(0, 3).forEach((plan, index) => {
                    const age = Math.round((Date.now() - plan.createdAt.getTime()) / 1000)
                    console.log(`   ${index + 1}. Plan ${plan.id} - Creado hace ${age}s`)
                })
                
                if (planCount > 3) {
                    console.log(`   ... y ${planCount - 3} planes más`)
                }
                console.log('')
            } else if (planCount > 0) {
                console.log(`📊 ${currentTime}: ${planCount} planes activos (últimos 5 min)`)
            } else {
                console.log(`✅ ${currentTime}: Sin actividad sospechosa`)
            }

            lastPlanCount = planCount

            // Esperar 10 segundos antes de la siguiente verificación
            await new Promise(resolve => setTimeout(resolve, 10000))

        } catch (error) {
            console.error('❌ Error en monitoreo:', error)
            await new Promise(resolve => setTimeout(resolve, 10000))
        }
    }
}

// Manejar cierre limpio
process.on('SIGINT', async () => {
    console.log('\n🛑 Deteniendo monitoreo...')
    await prisma.$disconnect()
    process.exit(0)
})

// Ejecutar monitoreo
monitorUser().catch(console.error) 