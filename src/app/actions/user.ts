'use server'

import { getCurrentUser } from '@/lib/auth'
import { prisma } from '@/server/db/prisma'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'

// Schema para actualizar perfil básico
const updateProfileSchema = z.object({
    name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
    email: z.string().email('Email inválido'),
    age: z.number().min(18, 'Debes ser mayor de 18 años').max(120, 'Edad inválida').optional(),
    gender: z.enum(['male', 'female', 'other']).optional(),
    height: z.number().min(100, 'Altura inválida').max(250, 'Altura inválida').optional(),
    weight: z.number().min(30, 'Peso inválido').max(300, 'Peso inválido').optional(),
    activityLevel: z.enum(['sedentary', 'lightly_active', 'moderately_active', 'very_active', 'extremely_active']).optional(),
    goal: z.enum(['lose_weight', 'maintain_weight', 'gain_weight']).optional(),
})

// Schema para preferencias dietéticas
const updateDietaryPreferencesSchema = z.object({
    isVegetarian: z.boolean().optional(),
    isVegan: z.boolean().optional(),
    isGlutenFree: z.boolean().optional(),
    isLactoseFree: z.boolean().optional(),
    allergies: z.array(z.string()).optional(),
    intolerances: z.array(z.string()).optional(),
    preferredCuisines: z.array(z.string()).optional(),
    dislikedIngredients: z.array(z.string()).optional(),
})

// Schema para objetivos nutricionales
const updateNutritionalGoalsSchema = z.object({
    targetCalories: z.number().min(1200, 'Calorías mínimas: 1200').max(5000, 'Calorías máximas: 5000'),
    targetProtein: z.number().min(0.8, 'Proteína mínima: 0.8g/kg').max(3.0, 'Proteína máxima: 3.0g/kg'),
    targetCarbs: z.number().min(20, 'Carbohidratos mínimos: 20%').max(65, 'Carbohidratos máximos: 65%'),
    targetFat: z.number().min(20, 'Grasas mínimas: 20%').max(35, 'Grasas máximas: 35%'),
    targetFiber: z.number().min(25, 'Fibra mínima: 25g').max(100, 'Fibra máxima: 100g').optional(),
    targetWater: z.number().min(1500, 'Agua mínima: 1.5L').max(5000, 'Agua máxima: 5L').optional(),
})

export async function updateProfile(formData: FormData) {
    try {
        const user = await getCurrentUser()
        if (!user?.id) {
            throw new Error('No autorizado')
        }

        const rawData = {
            name: formData.get('name') as string,
            email: formData.get('email') as string,
            age: formData.get('age') ? parseInt(formData.get('age') as string) : undefined,
            gender: formData.get('gender') as string,
            height: formData.get('height') ? parseInt(formData.get('height') as string) : undefined,
            weight: formData.get('weight') ? parseInt(formData.get('weight') as string) : undefined,
            activityLevel: formData.get('activityLevel') as string,
            goal: formData.get('goal') as string,
        }

        const validatedData = updateProfileSchema.parse(rawData)

        // Verificar si el email ya existe en otro usuario
        if (validatedData.email !== user.email) {
            const existingUser = await prisma.user.findUnique({
                where: { email: validatedData.email }
            })
            if (existingUser) {
                throw new Error('El email ya está en uso')
            }
        }

        // Actualizar usuario
        const updatedUser = await prisma.user.update({
            where: { id: user.id },
            data: {
                name: validatedData.name,
                email: validatedData.email,
            }
        })

        // Actualizar o crear perfil
        const updatedProfile = await prisma.profile.upsert({
            where: { userId: user.id },
            update: {
                sex: validatedData.gender,
                heightCm: validatedData.height,
                weightKg: validatedData.weight,
                activityLevel: validatedData.activityLevel,
                primaryGoal: validatedData.goal,
            },
            create: {
                userId: user.id,
                sex: validatedData.gender,
                heightCm: validatedData.height,
                weightKg: validatedData.weight,
                activityLevel: validatedData.activityLevel,
                primaryGoal: validatedData.goal,
            }
        })

        revalidatePath('/settings/profile')
        revalidatePath('/dashboard')

        return { success: true, data: { user: updatedUser, profile: updatedProfile } }
    } catch (error) {
        console.error('Error updating profile:', error)
        return { 
            success: false, 
            error: error instanceof Error ? error.message : 'Error desconocido' 
        }
    }
}

export async function updateDietaryPreferences(formData: FormData) {
    try {
        const user = await getCurrentUser()
        if (!user?.id) {
            throw new Error('No autorizado')
        }

        const rawData = {
            isVegetarian: formData.get('isVegetarian') === 'true',
            isVegan: formData.get('isVegan') === 'true',
            isGlutenFree: formData.get('isGlutenFree') === 'true',
            isLactoseFree: formData.get('isLactoseFree') === 'true',
            allergies: formData.getAll('allergies') as string[],
            intolerances: formData.getAll('intolerances') as string[],
            preferredCuisines: formData.getAll('preferredCuisines') as string[],
            dislikedIngredients: formData.getAll('dislikedIngredients') as string[],
        }

        const validatedData = updateDietaryPreferencesSchema.parse(rawData)

        // Actualizar o crear perfil con preferencias dietéticas
        const updatedProfile = await prisma.profile.upsert({
            where: { userId: user.id },
            update: {
                dietStyle: validatedData.isVegan ? 'vegan' : validatedData.isVegetarian ? 'vegetarian' : 'omnivore',
                allergies: validatedData.allergies,
                exclusions: validatedData.dislikedIngredients,
                favoriteCuisines: validatedData.preferredCuisines,
            },
            create: {
                userId: user.id,
                dietStyle: validatedData.isVegan ? 'vegan' : validatedData.isVegetarian ? 'vegetarian' : 'omnivore',
                allergies: validatedData.allergies,
                exclusions: validatedData.dislikedIngredients,
                favoriteCuisines: validatedData.preferredCuisines,
            }
        })

        revalidatePath('/settings/profile')
        revalidatePath('/dashboard')

        return { success: true, data: updatedProfile }
    } catch (error) {
        console.error('Error updating dietary preferences:', error)
        return { 
            success: false, 
            error: error instanceof Error ? error.message : 'Error desconocido' 
        }
    }
}

export async function updateNutritionalGoals(formData: FormData) {
    try {
        const user = await getCurrentUser()
        if (!user?.id) {
            throw new Error('No autorizado')
        }

        const rawData = {
            targetCalories: parseInt(formData.get('targetCalories') as string),
            targetProtein: parseFloat(formData.get('targetProtein') as string),
            targetCarbs: parseFloat(formData.get('targetCarbs') as string),
            targetFat: parseFloat(formData.get('targetFat') as string),
            targetFiber: formData.get('targetFiber') ? parseFloat(formData.get('targetFiber') as string) : undefined,
            targetWater: formData.get('targetWater') ? parseFloat(formData.get('targetWater') as string) : undefined,
        }

        // Validar datos (por ahora solo para verificar que son válidos)
        updateNutritionalGoalsSchema.parse(rawData)

        // Actualizar o crear perfil con objetivos nutricionales
        const updatedProfile = await prisma.profile.upsert({
            where: { userId: user.id },
            update: {
                // Estos campos no están en el modelo Profile actual, los comentamos por ahora
                // targetCalories: validatedData.targetCalories,
                // targetProtein: validatedData.targetProtein,
                // targetCarbs: validatedData.targetCarbs,
                // targetFat: validatedData.targetFat,
                // targetFiber: validatedData.targetFiber,
                // targetWater: validatedData.targetWater,
            },
            create: {
                userId: user.id,
                // Estos campos no están en el modelo Profile actual, los comentamos por ahora
                // targetCalories: validatedData.targetCalories,
                // targetProtein: validatedData.targetProtein,
                // targetCarbs: validatedData.targetCarbs,
                // targetFat: validatedData.targetFat,
                // targetFiber: validatedData.targetFiber,
                // targetWater: validatedData.targetWater,
            }
        })

        revalidatePath('/settings/profile')
        revalidatePath('/dashboard')

        return { success: true, data: updatedProfile }
    } catch (error) {
        console.error('Error updating nutritional goals:', error)
        return { 
            success: false, 
            error: error instanceof Error ? error.message : 'Error desconocido' 
        }
    }
}

export async function getUserProfile() {
    try {
        const user = await getCurrentUser()
        if (!user?.id) {
            throw new Error('No autorizado')
        }

        const profile = await prisma.profile.findUnique({
            where: { userId: user.id },
            include: {
                user: {
                    select: {
                        name: true,
                        email: true,
                    }
                }
            }
        })

        return { success: true, data: profile }
    } catch (error) {
        console.error('Error getting user profile:', error)
        return { 
            success: false, 
            error: error instanceof Error ? error.message : 'Error desconocido' 
        }
    }
} 