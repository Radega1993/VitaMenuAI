import { z } from 'zod'

// Ingredient schema
export const ingredientSchema = z.object({
    name: z.string(),
    quantity: z.number().positive(),
    unit: z.string(),
    category: z.string(),
    notes: z.string().optional(),
})

export type Ingredient = z.infer<typeof ingredientSchema>

// Instruction step schema
export const instructionStepSchema = z.object({
    step: z.number().positive(),
    description: z.string(),
    timeMinutes: z.number().optional(),
    tips: z.string().optional(),
})

export type InstructionStep = z.infer<typeof instructionStepSchema>

// Recipe schema
export const recipeSchema = z.object({
    name: z.string().min(1),
    description: z.string().optional(),
    prepTimeMinutes: z.number().min(1),
    cookTimeMinutes: z.number().min(0),
    totalTimeMinutes: z.number().min(1),
    difficulty: z.enum(['beginner', 'intermediate', 'advanced']),
    servings: z.number().min(1),

    // Nutrition per serving
    calories: z.number().min(0).optional(),
    protein: z.number().min(0).optional(),
    carbs: z.number().min(0).optional(),
    fat: z.number().min(0).optional(),
    fiber: z.number().min(0).optional(),

    // Recipe content
    ingredients: z.array(ingredientSchema).min(1),
    instructions: z.array(instructionStepSchema).min(1),

    // Metadata
    cuisine: z.string().optional(),
    tags: z.array(z.string()).optional(),
    equipment: z.array(z.string()).optional(),
})

export type Recipe = z.infer<typeof recipeSchema>

// Meal schema
export const mealSchema = z.object({
    dayIndex: z.number().min(0).max(6), // 0-6 (Monday-Sunday)
    mealType: z.enum(['breakfast', 'lunch', 'dinner']),
    recipe: recipeSchema,
    servings: z.number().min(1).default(1),
})

export type Meal = z.infer<typeof mealSchema>

// Weekly plan schema
export const weeklyPlanSchema = z.object({
    weekStartDate: z.date(),
    meals: z.array(mealSchema),

    // Totals
    totalCalories: z.number().min(0).optional(),
    totalProtein: z.number().min(0).optional(),
    totalCarbs: z.number().min(0).optional(),
    totalFat: z.number().min(0).optional(),
    totalFiber: z.number().min(0).optional(),
})

export type WeeklyPlan = z.infer<typeof weeklyPlanSchema>

// Shopping list item schema
export const shoppingListItemSchema = z.object({
    category: z.string(),
    name: z.string(),
    quantity: z.number().positive(),
    unit: z.string(),
    recipes: z.array(z.string()).optional(), // Recipe names that use this ingredient
    notes: z.string().optional(),
})

export type ShoppingListItem = z.infer<typeof shoppingListItemSchema>

// Shopping list schema
export const shoppingListSchema = z.object({
    items: z.array(shoppingListItemSchema),
    totalItems: z.number().min(0),
    estimatedCost: z.number().min(0).optional(),
})

export type ShoppingList = z.infer<typeof shoppingListSchema>

// Plan generation request schema
export const planGenerationRequestSchema = z.object({
    profile: z.object({
        // Personal data
        birthdate: z.date().optional(),
        sex: z.enum(['male', 'female', 'other', 'na']).optional(),
        heightCm: z.number().min(100).max(250).optional(),
        weightKg: z.number().min(30).max(300).optional(),
        targetWeightKg: z.number().min(30).max(300).optional(),
        activityLevel: z.enum(['sedentary', 'light', 'moderate', 'active', 'very_active']).optional(),

        // Goals
        primaryGoal: z.enum(['fat_loss', 'maintenance', 'muscle_gain', 'health_energy', 'medical_diet']).optional(),
        medicalNotes: z.string().optional(),
        secondaryGoals: z.array(z.enum(['digestion', 'lower_sugar', 'higher_fiber', 'sport_performance'])).optional(),

        // Diet preferences
        dietStyle: z.enum(['omnivore', 'vegetarian', 'vegan', 'pescetarian', 'flexitarian', 'keto', 'mediterranean', 'other']).optional(),
        dietStyleOther: z.string().optional(),
        allergies: z.array(z.enum(['gluten', 'lactose', 'nuts', 'soy', 'egg', 'fish_shellfish', 'sesame', 'none', 'other'])).optional(),
        allergiesOther: z.string().optional(),
        exclusions: z.array(z.string()).optional(),

        // Cooking preferences
        maxTimePerMeal: z.enum(['10', '20', '30', '45']).optional(),
        skillLevel: z.enum(['beginner', 'intermediate', 'advanced']).optional(),
        equipment: z.array(z.enum(['microwave', 'basic_stove', 'oven', 'robot', 'airfryer'])).optional(),

        // Logistics
        servingsDefault: z.number().min(1).max(8).optional(),
        batchCooking: z.boolean().optional(),
        budgetLevel: z.enum(['low', 'medium', 'high']).optional(),
        shoppingPlace: z.array(z.enum(['supermarket', 'bio', 'online', 'mixed'])).optional(),

        // Taste preferences
        favoriteCuisines: z.array(z.enum(['mediterranean', 'asian', 'mexican', 'indian', 'american', 'arabic', 'international'])).optional(),
        favoriteDishes: z.array(z.string()).optional(),
        preferredFlavors: z.array(z.enum(['sweet', 'salty', 'spicy', 'acid'])).optional(),
        avoidFlavors: z.array(z.enum(['spicy', 'bitter', 'very_sweet'])).optional(),

        // Delivery preferences
        mealsPerDay: z.array(z.enum(['breakfast', 'lunch', 'dinner'])).optional(),
    }),

    // Plan preferences
    weekStartDate: z.date(),
    mealsPerDay: z.array(z.enum(['breakfast', 'lunch', 'dinner'])).min(1).max(3),

    // Optional overrides
    targetCalories: z.number().min(1000).max(5000).optional(),
    targetProtein: z.number().min(0).max(500).optional(),
    targetCarbs: z.number().min(0).max(1000).optional(),
    targetFat: z.number().min(0).max(200).optional(),
})

export type PlanGenerationRequest = z.infer<typeof planGenerationRequestSchema>

// Recipe regeneration request schema
export const recipeRegenerationRequestSchema = z.object({
    dayIndex: z.number().min(0).max(6),
    mealType: z.enum(['breakfast', 'lunch', 'dinner']),
    servings: z.number().min(1).default(1),
    constraints: z.object({
        maxTimeMinutes: z.number().min(1).optional(),
        avoidIngredients: z.array(z.string()).optional(),
        preferredCuisines: z.array(z.string()).optional(),
        difficulty: z.enum(['beginner', 'intermediate', 'advanced']).optional(),
    }).optional(),
})

export type RecipeRegenerationRequest = z.infer<typeof recipeRegenerationRequestSchema> 