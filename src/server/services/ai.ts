// import { z } from 'zod'
import type { PlanGenerationRequest, Recipe, RecipeRegenerationRequest, WeeklyPlan } from '@/schemas/plan'
import { recipeSchema, weeklyPlanSchema } from '@/schemas/plan'
import type { Profile } from '@/schemas/profile'
import { adjustMacrosForDiet, calculateMacros, type MacroTargets } from '@/server/lib/macros'

// Mock AI service for development - replace with actual LLM integration
export class AIService {
    private static instance: AIService

    static getInstance(): AIService {
        if (!AIService.instance) {
            AIService.instance = new AIService()
        }
        return AIService.instance
    }

    async generateWeeklyPlan(request: PlanGenerationRequest): Promise<WeeklyPlan> {
        console.log('Generating weekly plan for:', request.profile)

        // Calculate macros based on user profile
        const macros = this.calculateUserMacros(request.profile)

        // Generate meals for each day and meal type
        const meals = []
        // const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

        for (let dayIndex = 0; dayIndex < 7; dayIndex++) {
            for (const mealType of request.mealsPerDay) {
                const meal = await this.generateMeal(dayIndex, mealType, request.profile, macros)
                meals.push(meal)
            }
        }

        // Calculate totals
        const totals = this.calculatePlanTotals(meals)

        const plan: WeeklyPlan = {
            weekStartDate: request.weekStartDate,
            meals,
            ...totals
        }

        // Validate the generated plan
        const validation = weeklyPlanSchema.safeParse(plan)
        if (!validation.success) {
            console.error('Generated plan validation failed:', validation.error)
            throw new Error('Failed to generate valid weekly plan')
        }

        return validation.data
    }

    async regenerateRecipe(request: RecipeRegenerationRequest, profile: Profile): Promise<Recipe> {
        console.log('Regenerating recipe for:', request)

        const macros = this.calculateUserMacros(profile)
        const mealType = request.mealType

        // Generate a new recipe with constraints
        const recipe = await this.generateRecipe(mealType, profile, macros, request.constraints)

        // Validate the generated recipe
        const validation = recipeSchema.safeParse(recipe)
        if (!validation.success) {
            console.error('Generated recipe validation failed:', validation.error)
            throw new Error('Failed to generate valid recipe')
        }

        return validation.data
    }

    private calculateUserMacros(profile: Partial<Profile>): MacroTargets {
        if (!profile.birthdate || !profile.sex || !profile.heightCm || !profile.weightKg || !profile.activityLevel || !profile.primaryGoal) {
            // Return default macros if profile is incomplete
            return {
                calories: 2000,
                protein: 150,
                carbs: 200,
                fat: 67,
                fiber: 28
            }
        }

        const metrics = {
            birthdate: profile.birthdate,
            sex: profile.sex,
            heightCm: profile.heightCm,
            weightKg: profile.weightKg,
            targetWeightKg: profile.targetWeightKg,
            activityLevel: profile.activityLevel,
            primaryGoal: profile.primaryGoal
        }

        let macros = calculateMacros(metrics)

        // Adjust for diet style if specified
        if (profile.dietStyle) {
            macros = adjustMacrosForDiet(macros, profile.dietStyle)
        }

        return macros
    }

    private async generateMeal(dayIndex: number, mealType: string, profile: Partial<Profile>, macros: MacroTargets) {
        const recipe = await this.generateRecipe(mealType, profile, macros)

        return {
            dayIndex,
            mealType: mealType as 'breakfast' | 'lunch' | 'dinner',
            recipe,
            servings: profile.servingsDefault || 1
        }
    }

    private async generateRecipe(mealType: string, profile: Partial<Profile>, macros: MacroTargets, constraints?: any): Promise<Recipe> {
        // Mock recipe generation - replace with actual LLM call
        const recipes = this.getMockRecipes(mealType, profile, constraints)
        const randomRecipe = recipes[Math.floor(Math.random() * recipes.length)]

        // Adjust recipe based on user preferences
        return this.adjustRecipeForUser(randomRecipe, profile, macros)
    }

    private getMockRecipes(mealType: string, _profile: Partial<Profile>, _constraints?: any): Recipe[] {
        const baseRecipes = {
            breakfast: [
                {
                    name: 'Avena con Frutas y Frutos Secos',
                    description: 'Avena cremosa con frutas frescas y frutos secos',
                    prepTimeMinutes: 5,
                    cookTimeMinutes: 10,
                    totalTimeMinutes: 15,
                    difficulty: 'beginner' as const,
                    servings: 1,
                    calories: 350,
                    protein: 12,
                    carbs: 55,
                    fat: 12,
                    fiber: 8,
                    ingredients: [
                        { name: 'Avena', quantity: 50, unit: 'g', category: 'Cereales' },
                        { name: 'Leche', quantity: 200, unit: 'ml', category: 'Lácteos' },
                        { name: 'Plátano', quantity: 1, unit: 'unidad', category: 'Frutas' },
                        { name: 'Nueces', quantity: 15, unit: 'g', category: 'Frutos secos' },
                        { name: 'Miel', quantity: 5, unit: 'g', category: 'Endulzantes' }
                    ],
                    instructions: [
                        { step: 1, description: 'Calentar la leche en una olla' },
                        { step: 2, description: 'Añadir la avena y cocinar 5 minutos' },
                        { step: 3, description: 'Cortar el plátano y añadir las nueces' },
                        { step: 4, description: 'Endulzar con miel al gusto' }
                    ],
                    cuisine: 'mediterranean',
                    tags: ['desayuno', 'saludable', 'fibra'],
                    equipment: ['basic_stove']
                }
            ],
            lunch: [
                {
                    name: 'Ensalada Mediterránea con Atún',
                    description: 'Ensalada fresca con atún, verduras y aceite de oliva',
                    prepTimeMinutes: 15,
                    cookTimeMinutes: 0,
                    totalTimeMinutes: 15,
                    difficulty: 'beginner' as const,
                    servings: 1,
                    calories: 450,
                    protein: 35,
                    carbs: 25,
                    fat: 25,
                    fiber: 8,
                    ingredients: [
                        { name: 'Lechuga', quantity: 100, unit: 'g', category: 'Verduras' },
                        { name: 'Tomate', quantity: 1, unit: 'unidad', category: 'Verduras' },
                        { name: 'Pepino', quantity: 0.5, unit: 'unidad', category: 'Verduras' },
                        { name: 'Atún', quantity: 100, unit: 'g', category: 'Pescado' },
                        { name: 'Aceite de oliva', quantity: 15, unit: 'ml', category: 'Aceites' },
                        { name: 'Limón', quantity: 0.5, unit: 'unidad', category: 'Frutas' }
                    ],
                    instructions: [
                        { step: 1, description: 'Lavar y cortar las verduras' },
                        { step: 2, description: 'Escurrir el atún' },
                        { step: 3, description: 'Mezclar todos los ingredientes' },
                        { step: 4, description: 'Aliñar con aceite de oliva y limón' }
                    ],
                    cuisine: 'mediterranean',
                    tags: ['ensalada', 'proteína', 'fresco'],
                    equipment: ['basic_stove']
                }
            ],
            dinner: [
                {
                    name: 'Pollo al Horno con Verduras',
                    description: 'Pechuga de pollo asada con verduras de temporada',
                    prepTimeMinutes: 10,
                    cookTimeMinutes: 25,
                    totalTimeMinutes: 35,
                    difficulty: 'intermediate' as const,
                    servings: 1,
                    calories: 400,
                    protein: 40,
                    carbs: 20,
                    fat: 18,
                    fiber: 6,
                    ingredients: [
                        { name: 'Pechuga de pollo', quantity: 150, unit: 'g', category: 'Carne' },
                        { name: 'Brócoli', quantity: 100, unit: 'g', category: 'Verduras' },
                        { name: 'Zanahoria', quantity: 1, unit: 'unidad', category: 'Verduras' },
                        { name: 'Aceite de oliva', quantity: 10, unit: 'ml', category: 'Aceites' },
                        { name: 'Especias', quantity: 5, unit: 'g', category: 'Especias' }
                    ],
                    instructions: [
                        { step: 1, description: 'Precalentar el horno a 200°C' },
                        { step: 2, description: 'Sazonar el pollo con especias' },
                        { step: 3, description: 'Cortar las verduras' },
                        { step: 4, description: 'Asar 25 minutos hasta que esté dorado' }
                    ],
                    cuisine: 'mediterranean',
                    tags: ['proteína', 'horno', 'saludable'],
                    equipment: ['oven', 'basic_stove']
                }
            ]
        }

        return baseRecipes[mealType as keyof typeof baseRecipes] || []
    }

    private adjustRecipeForUser(recipe: Recipe, profile: Partial<Profile>, _macros: MacroTargets): Recipe {
        let adjustedRecipe = { ...recipe }

        // Adjust for dietary restrictions
        if (profile.allergies?.includes('lactose')) {
            adjustedRecipe = this.removeLactoseIngredients(adjustedRecipe)
        }

        if (profile.allergies?.includes('gluten')) {
            adjustedRecipe = this.removeGlutenIngredients(adjustedRecipe)
        }

        // Adjust for exclusions
        if (profile.exclusions) {
            adjustedRecipe = this.removeExcludedIngredients(adjustedRecipe, profile.exclusions)
        }

        // Adjust for time constraints
        if (profile.maxTimePerMeal && adjustedRecipe.totalTimeMinutes > parseInt(profile.maxTimePerMeal)) {
            adjustedRecipe = this.simplifyRecipe(adjustedRecipe, parseInt(profile.maxTimePerMeal))
        }

        // Adjust for skill level
        if (profile.skillLevel === 'beginner') {
            adjustedRecipe = this.simplifyInstructions(adjustedRecipe)
        }

        return adjustedRecipe
    }

    private removeLactoseIngredients(recipe: Recipe): Recipe {
        const lactoseIngredients = ['leche', 'queso', 'yogur', 'mantequilla', 'crema']
        const filteredIngredients = recipe.ingredients.filter(
            ingredient => !lactoseIngredients.some(lactose =>
                ingredient.name.toLowerCase().includes(lactose)
            )
        )

        return {
            ...recipe,
            ingredients: filteredIngredients
        }
    }

    private removeGlutenIngredients(recipe: Recipe): Recipe {
        const glutenIngredients = ['trigo', 'harina', 'pan', 'pasta', 'cereal']
        const filteredIngredients = recipe.ingredients.filter(
            ingredient => !glutenIngredients.some(gluten =>
                ingredient.name.toLowerCase().includes(gluten)
            )
        )

        return {
            ...recipe,
            ingredients: filteredIngredients
        }
    }

    private removeExcludedIngredients(recipe: Recipe, exclusions: string[]): Recipe {
        const filteredIngredients = recipe.ingredients.filter(
            ingredient => !exclusions.some(exclusion =>
                ingredient.name.toLowerCase().includes(exclusion.toLowerCase())
            )
        )

        return {
            ...recipe,
            ingredients: filteredIngredients
        }
    }

    private simplifyRecipe(recipe: Recipe, maxTime: number): Recipe {
        // Reduce number of ingredients and steps for faster preparation
        const simplifiedIngredients = recipe.ingredients.slice(0, Math.max(3, recipe.ingredients.length - 2))
        const simplifiedInstructions = recipe.instructions.slice(0, Math.max(2, recipe.instructions.length - 1))

        return {
            ...recipe,
            ingredients: simplifiedIngredients,
            instructions: simplifiedInstructions,
            prepTimeMinutes: Math.min(recipe.prepTimeMinutes, 10),
            totalTimeMinutes: Math.min(recipe.totalTimeMinutes, maxTime)
        }
    }

    private simplifyInstructions(recipe: Recipe): Recipe {
        const simplifiedInstructions = recipe.instructions.map((instruction, _index) => ({
            ...instruction,
            description: instruction.description.replace(/técnicas? avanzadas?/gi, 'pasos simples'),
            tips: undefined // Remove advanced tips
        }))

        return {
            ...recipe,
            instructions: simplifiedInstructions
        }
    }

    private calculatePlanTotals(meals: any[]): Partial<WeeklyPlan> {
        let totalCalories = 0
        let totalProtein = 0
        let totalCarbs = 0
        let totalFat = 0
        let totalFiber = 0

        meals.forEach(meal => {
            const recipe = meal.recipe
            const servings = meal.servings

            totalCalories += (recipe.calories || 0) * servings
            totalProtein += (recipe.protein || 0) * servings
            totalCarbs += (recipe.carbs || 0) * servings
            totalFat += (recipe.fat || 0) * servings
            totalFiber += (recipe.fiber || 0) * servings
        })

        return {
            totalCalories: Math.round(totalCalories),
            totalProtein: Math.round(totalProtein * 10) / 10,
            totalCarbs: Math.round(totalCarbs * 10) / 10,
            totalFat: Math.round(totalFat * 10) / 10,
            totalFiber: Math.round(totalFiber * 10) / 10
        }
    }
}

export const aiService = AIService.getInstance()
