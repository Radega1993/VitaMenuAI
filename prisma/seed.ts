import { PrismaClient } from '@prisma/client'
import { hash } from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
    console.log('🌱 Iniciando seed de la base de datos...')

    // Limpiar base de datos
    await prisma.$transaction([
        prisma.emailLog.deleteMany(),
        prisma.feedback.deleteMany(),
        prisma.favorite.deleteMany(),
        prisma.shoppingList.deleteMany(),
        prisma.meal.deleteMany(),
        prisma.weeklyPlan.deleteMany(),
        prisma.emailSchedule.deleteMany(),
        prisma.subscription.deleteMany(),
        prisma.profile.deleteMany(),
        prisma.session.deleteMany(),
        prisma.account.deleteMany(),
        prisma.verificationToken.deleteMany(),
        prisma.recipe.deleteMany(),
        prisma.user.deleteMany(),
    ])

    console.log('🧹 Base de datos limpiada')

    // Crear usuario de prueba con contraseña hasheada
    const hashedPassword = await hash('password123', 12)
    const testUser = await prisma.user.create({
        data: {
            email: 'test@vitamenuai.com',
            name: 'Usuario de Prueba',
            emailVerified: new Date(),
            password: hashedPassword,
        }
    })

    console.log('👤 Usuario de prueba creado:', testUser.email)
    console.log('🔑 Contraseña de prueba: password123')

      // Crear perfil de usuario
  await prisma.profile.create({
        data: {
            userId: testUser.id,
            birthdate: new Date('1990-01-01'),
            sex: 'other',
            heightCm: 170,
            weightKg: 70,
            targetWeightKg: 65,
            activityLevel: 'moderate',
            primaryGoal: 'weight_loss',
            dietStyle: 'balanced',
            allergies: ['lactose'],
            maxTimePerMeal: 30,
            skillLevel: 'intermediate',
            servingsDefault: 2,
            budgetLevel: 'medium',
            favoriteCuisines: ['mediterranean', 'italian'],
            mealsPerDay: ['breakfast', 'lunch', 'dinner'],
            timezone: 'Europe/Madrid',
            emailDayOfWeek: 1,
            emailHour: '08:00',
            deliveryFormats: ['email', 'web'],
            gdprConsent: true,
            marketingConsent: false,
        }
    })

    console.log('📋 Perfil de usuario creado')

    // Crear suscripción
    await prisma.subscription.create({
        data: {
            userId: testUser.id,
            plan: 'premium',
            status: 'active',
            currentPeriodStart: new Date(),
            currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 días
        }
    })

    console.log('💳 Suscripción creada')

    // Crear recetas de ejemplo
    const recipes = [
        {
            name: 'Ensalada Mediterránea',
            description: 'Ensalada fresca con ingredientes mediterráneos',
            prepTimeMinutes: 10,
            cookTimeMinutes: 0,
            totalTimeMinutes: 10,
            difficulty: 'beginner',
            servings: 2,
            calories: 250,
            protein: 8,
            carbs: 15,
            fat: 18,
            fiber: 6,
            ingredients: [
                { name: 'Lechuga romana', quantity: 1, unit: 'unidad', category: 'vegetables' },
                { name: 'Tomates cherry', quantity: 200, unit: 'g', category: 'vegetables' },
                { name: 'Pepino', quantity: 1, unit: 'unidad', category: 'vegetables' },
                { name: 'Aceitunas negras', quantity: 50, unit: 'g', category: 'vegetables' },
                { name: 'Aceite de oliva', quantity: 30, unit: 'ml', category: 'oils' },
                { name: 'Limón', quantity: 1, unit: 'unidad', category: 'fruits' },
            ],
            instructions: [
                'Lavar y cortar la lechuga',
                'Cortar los tomates por la mitad',
                'Pelar y cortar el pepino',
                'Mezclar todos los ingredientes',
                'Aliñar con aceite de oliva y limón',
            ],
            cuisine: 'mediterranean',
            tags: ['saludable', 'vegetariano', 'rápido'],
            equipment: ['cuchillo', 'tabla de cortar', 'bol'],
        },
        {
            name: 'Pollo a la Plancha con Verduras',
            description: 'Pechuga de pollo a la plancha con verduras salteadas',
            prepTimeMinutes: 15,
            cookTimeMinutes: 20,
            totalTimeMinutes: 35,
            difficulty: 'intermediate',
            servings: 2,
            calories: 350,
            protein: 35,
            carbs: 20,
            fat: 12,
            fiber: 8,
            ingredients: [
                { name: 'Pechuga de pollo', quantity: 300, unit: 'g', category: 'meat' },
                { name: 'Brócoli', quantity: 200, unit: 'g', category: 'vegetables' },
                { name: 'Zanahoria', quantity: 2, unit: 'unidad', category: 'vegetables' },
                { name: 'Aceite de oliva', quantity: 15, unit: 'ml', category: 'oils' },
                { name: 'Sal', quantity: 5, unit: 'g', category: 'seasonings' },
                { name: 'Pimienta', quantity: 2, unit: 'g', category: 'seasonings' },
            ],
            instructions: [
                'Sazonar el pollo con sal y pimienta',
                'Cocinar el pollo a la plancha 8-10 minutos por lado',
                'Cortar las verduras en trozos pequeños',
                'Saltear las verduras en aceite de oliva',
                'Servir el pollo con las verduras',
            ],
            cuisine: 'international',
            tags: ['proteico', 'saludable', 'equilibrado'],
            equipment: ['plancha', 'sartén', 'cuchillo'],
        },
        {
            name: 'Avena con Frutas y Frutos Secos',
            description: 'Desayuno nutritivo con avena, frutas frescas y frutos secos',
            prepTimeMinutes: 5,
            cookTimeMinutes: 10,
            totalTimeMinutes: 15,
            difficulty: 'beginner',
            servings: 1,
            calories: 320,
            protein: 12,
            carbs: 45,
            fat: 15,
            fiber: 8,
            ingredients: [
                { name: 'Avena', quantity: 80, unit: 'g', category: 'grains' },
                { name: 'Leche', quantity: 200, unit: 'ml', category: 'dairy' },
                { name: 'Plátano', quantity: 1, unit: 'unidad', category: 'fruits' },
                { name: 'Fresas', quantity: 100, unit: 'g', category: 'fruits' },
                { name: 'Nueces', quantity: 30, unit: 'g', category: 'nuts' },
                { name: 'Miel', quantity: 15, unit: 'ml', category: 'sweeteners' },
            ],
            instructions: [
                'Calentar la leche en una cazuela',
                'Agregar la avena y cocinar a fuego medio',
                'Cortar las frutas en trozos',
                'Servir la avena con frutas y frutos secos',
                'Endulzar con miel al gusto',
            ],
            cuisine: 'international',
            tags: ['desayuno', 'saludable', 'vegetariano'],
            equipment: ['cazuela', 'cuchara', 'cuchillo'],
        }
    ]

    for (const recipeData of recipes) {
        await prisma.recipe.create({
            data: recipeData
        })
    }

    console.log('🍳 Recetas de ejemplo creadas')

    // Crear plan semanal de ejemplo
    const weeklyPlan = await prisma.weeklyPlan.create({
        data: {
            userId: testUser.id,
            weekStartDate: new Date('2024-01-01'),
            status: 'active',
            totalCalories: 2100,
            totalProtein: 120,
            totalCarbs: 200,
            totalFat: 70,
            totalFiber: 35,
        }
    })

    console.log('📅 Plan semanal creado')

    // Crear comidas para el plan
    const mealTypes = ['breakfast', 'lunch', 'dinner']
    const days = [0, 1, 2, 3, 4, 5, 6] // Lunes a Domingo

    for (const day of days) {
        for (const mealType of mealTypes) {
            await prisma.meal.create({
                data: {
                    planId: weeklyPlan.id,
                    dayIndex: day,
                    mealType,
                    servings: 2,
                    recipeName: `Comida ${mealType} día ${day + 1}`,
                    calories: 700,
                    protein: 40,
                    carbs: 67,
                    fat: 23,
                    fiber: 12,
                }
            })
        }
    }

    console.log('🍽️ Comidas del plan creadas')

    // Crear lista de compra
    await prisma.shoppingList.create({
        data: {
            planId: weeklyPlan.id,
            items: [
                { category: 'vegetables', name: 'Lechuga romana', quantity: 2, unit: 'unidad', recipes: ['Ensalada Mediterránea'] },
                { category: 'vegetables', name: 'Tomates cherry', quantity: 400, unit: 'g', recipes: ['Ensalada Mediterránea'] },
                { category: 'meat', name: 'Pechuga de pollo', quantity: 600, unit: 'g', recipes: ['Pollo a la Plancha'] },
                { category: 'grains', name: 'Avena', quantity: 160, unit: 'g', recipes: ['Avena con Frutas'] },
                { category: 'fruits', name: 'Plátanos', quantity: 7, unit: 'unidad', recipes: ['Avena con Frutas'] },
                { category: 'dairy', name: 'Leche', quantity: 1400, unit: 'ml', recipes: ['Avena con Frutas'] },
            ],
            totalItems: 6,
            estimatedCost: 25.50,
        }
    })

    console.log('🛒 Lista de compra creada')

    // Crear horario de emails
    await prisma.emailSchedule.create({
        data: {
            userId: testUser.id,
            dayOfWeek: 1, // Lunes
            hour: '08:00',
            timezone: 'Europe/Madrid',
            nextRunAt: new Date('2024-01-01T08:00:00'),
            isActive: true,
        }
    })

    console.log('📧 Horario de emails configurado')

    console.log('✅ Seed completado exitosamente!')
}

main()
    .catch((e) => {
        console.error('❌ Error durante el seed:', e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    }) 