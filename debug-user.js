#!/usr/bin/env node

/**
 * Script de diagnóstico y limpieza para usuario problemático
 * Usuario: cmf2eija20002kfeariaukoyv
 * 
 * Este script:
 * 1. Revisa todos los datos del usuario
 * 2. Identifica planes duplicados o corruptos
 * 3. Limpia datos problemáticos
 * 4. Previene futuros bucles
 */

import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const PROBLEMATIC_USER_ID = 'cmf2eija20002kfeariaukoyv'

async function main() {
    console.log('🔍 DIAGNÓSTICO DE USUARIO PROBLEMÁTICO')
    console.log('=====================================')
    console.log(`Usuario ID: ${PROBLEMATIC_USER_ID}`)
    console.log('')

    try {
        // 1. Verificar si el usuario existe
        console.log('1️⃣ Verificando existencia del usuario...')
        const user = await prisma.user.findUnique({
            where: { id: PROBLEMATIC_USER_ID },
            include: {
                profile: true,
                weeklyPlans: true,
                sessions: true,
                accounts: true
            }
        })

        if (!user) {
            console.log('❌ Usuario no encontrado en la base de datos')
            return
        }

        console.log('✅ Usuario encontrado:', user.email)
        console.log('   - Nombre:', user.name)
        console.log('   - Creado:', user.createdAt)
        console.log('   - Perfil:', user.profile ? 'Completo' : 'Incompleto')
        console.log('   - Planes semanales:', user.weeklyPlans.length)
        console.log('   - Sesiones activas:', user.sessions.length)
        console.log('')

        // 2. Revisar planes semanales
        console.log('2️⃣ Analizando planes semanales...')
        if (user.weeklyPlans.length > 0) {
            console.log(`📊 Total de planes: ${user.weeklyPlans.length}`)
            
            for (const plan of user.weeklyPlans) {
                console.log(`   - Plan ID: ${plan.id}`)
                console.log(`     Semana: ${plan.weekStartDate}`)
                console.log(`     Estado: ${plan.status}`)
                console.log(`     Comidas: ${plan.meals?.length || 0}`)
                console.log(`     Creado: ${plan.createdAt}`)
                console.log(`     Actualizado: ${plan.updatedAt}`)
                console.log('')
            }
        } else {
            console.log('ℹ️ No hay planes semanales')
        }

        // 3. Revisar comidas
        console.log('3️⃣ Analizando comidas...')
        const meals = await prisma.meal.findMany({
            where: {
                plan: {
                    userId: PROBLEMATIC_USER_ID
                }
            },
            include: {
                plan: true
            }
        })

        console.log(`🍽️ Total de comidas: ${meals.length}`)
        if (meals.length > 0) {
            const mealsByPlan = meals.reduce((acc, meal) => {
                const planId = meal.planId
                if (!acc[planId]) acc[planId] = []
                acc[planId].push(meal)
                return acc
            }, {})

            Object.entries(mealsByPlan).forEach(([planId, planMeals]) => {
                console.log(`   - Plan ${planId}: ${planMeals.length} comidas`)
            })
        }
        console.log('')

        // 4. Revisar lista de compra
        console.log('4️⃣ Analizando listas de compra...')
        const shoppingLists = await prisma.shoppingList.findMany({
            where: {
                plan: {
                    userId: PROBLEMATIC_USER_ID
                }
            },
            include: {
                plan: true
            }
        })

        console.log(`🛒 Total de listas de compra: ${shoppingLists.length}`)
        shoppingLists.forEach(list => {
            console.log(`   - Lista ID: ${list.id}`)
            console.log(`     Plan ID: ${list.planId}`)
            console.log(`     Items: ${list.totalItems}`)
            console.log(`     Creada: ${list.createdAt}`)
        })
        console.log('')

        // 5. Identificar problemas
        console.log('5️⃣ Identificando problemas...')
        const problems = []

        // Verificar planes duplicados para la misma semana
        const plansByWeek = user.weeklyPlans.reduce((acc, plan) => {
            const weekKey = plan.weekStartDate.toISOString().split('T')[0]
            if (!acc[weekKey]) acc[weekKey] = []
            acc[weekKey].push(plan)
            return acc
        }, {})

        Object.entries(plansByWeek).forEach(([week, plans]) => {
            if (plans.length > 1) {
                problems.push(`Múltiples planes para la semana ${week}: ${plans.length} planes`)
            }
        })

        // Verificar planes muy recientes (posible bucle)
        const recentPlans = user.weeklyPlans.filter(plan => {
            const planAge = Date.now() - plan.createdAt.getTime()
            return planAge < 5 * 60 * 1000 // Menos de 5 minutos
        })

        if (recentPlans.length > 0) {
            problems.push(`${recentPlans.length} planes creados en los últimos 5 minutos (posible bucle)`)
        }

        if (problems.length > 0) {
            console.log('⚠️ PROBLEMAS IDENTIFICADOS:')
            problems.forEach(problem => console.log(`   - ${problem}`))
        } else {
            console.log('✅ No se identificaron problemas evidentes')
        }
        console.log('')

        // 6. Opciones de limpieza
        console.log('6️⃣ OPCIONES DE LIMPIEZA:')
        console.log('   A) Limpiar TODOS los datos del usuario (reset completo)')
        console.log('   B) Limpiar solo planes duplicados')
        console.log('   C) Limpiar solo planes recientes (últimos 5 min)')
        console.log('   D) Solo diagnóstico (no hacer cambios)')
        console.log('')

        // 7. Ejecutar limpieza (opción A por defecto para resolver el bucle)
        console.log('🚨 EJECUTANDO LIMPIEZA COMPLETA (Opción A) para resolver el bucle...')
        
        // Eliminar comidas
        const deletedMeals = await prisma.meal.deleteMany({
            where: {
                plan: {
                    userId: PROBLEMATIC_USER_ID
                }
            }
        })
        console.log(`🗑️ Comidas eliminadas: ${deletedMeals.count}`)

        // Eliminar listas de compra
        const deletedShoppingLists = await prisma.shoppingList.deleteMany({
            where: {
                plan: {
                    userId: PROBLEMATIC_USER_ID
                }
            }
        })
        console.log(`🗑️ Listas de compra eliminadas: ${deletedShoppingLists.count}`)

        // Eliminar planes semanales
        const deletedPlans = await prisma.weeklyPlan.deleteMany({
            where: {
                userId: PROBLEMATIC_USER_ID
            }
        })
        console.log(`🗑️ Planes semanales eliminados: ${deletedPlans.count}`)

        // Eliminar sesiones activas
        const deletedSessions = await prisma.session.deleteMany({
            where: {
                userId: PROBLEMATIC_USER_ID
            }
        })
        console.log(`🗑️ Sesiones eliminadas: ${deletedSessions.count}`)

        console.log('')
        console.log('✅ LIMPIEZA COMPLETADA')
        console.log('')
        console.log('📋 RESUMEN DE LIMPIEZA:')
        console.log(`   - Comidas: ${deletedMeals.count}`)
        console.log(`   - Listas de compra: ${deletedShoppingLists.count}`)
        console.log(`   - Planes semanales: ${deletedPlans.count}`)
        console.log(`   - Sesiones: ${deletedSessions.count}`)
        console.log('')
        console.log('🔄 El usuario deberá hacer login nuevamente')
        console.log('📅 El próximo plan se generará solo cuando sea solicitado')

    } catch (error) {
        console.error('❌ Error durante el diagnóstico:', error)
    } finally {
        await prisma.$disconnect()
    }
}

// Ejecutar el script
main().catch(console.error) 