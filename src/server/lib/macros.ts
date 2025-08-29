// Macros calculation service using Mifflin-St Jeor formula

export interface MacroTargets {
    calories: number
    protein: number
    carbs: number
    fat: number
    fiber: number
}

export interface UserMetrics {
    birthdate: Date
    sex: 'male' | 'female' | 'other' | 'na'
    heightCm: number
    weightKg: number
    targetWeightKg?: number
    activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active'
    primaryGoal: 'fat_loss' | 'maintenance' | 'muscle_gain' | 'health_energy' | 'medical_diet'
}

// Activity multipliers for Mifflin-St Jeor
const ACTIVITY_MULTIPLIERS = {
    sedentary: 1.2,      // Little or no exercise
    light: 1.375,        // Light exercise 1-3 days/week
    moderate: 1.55,      // Moderate exercise 3-5 days/week
    active: 1.725,       // Hard exercise 6-7 days/week
    very_active: 1.9     // Very hard exercise, physical job
}

// Goal-based calorie adjustments
const GOAL_ADJUSTMENTS = {
    fat_loss: -500,      // 500 calorie deficit for ~0.5kg/week loss
    maintenance: 0,      // No adjustment
    muscle_gain: 300,    // 300 calorie surplus for muscle gain
    health_energy: 0,    // No adjustment, focus on quality
    medical_diet: 0      // No adjustment, follow medical guidance
}

// Macro ratios by goal
const MACRO_RATIOS = {
    fat_loss: {
        protein: 0.3,    // 30% protein for satiety and muscle preservation
        carbs: 0.4,      // 40% carbs for energy
        fat: 0.3         // 30% fat for hormone production
    },
    maintenance: {
        protein: 0.25,   // 25% protein
        carbs: 0.45,     // 45% carbs
        fat: 0.3         // 30% fat
    },
    muscle_gain: {
        protein: 0.3,    // 30% protein for muscle building
        carbs: 0.45,     // 45% carbs for energy and recovery
        fat: 0.25        // 25% fat
    },
    health_energy: {
        protein: 0.25,   // 25% protein
        carbs: 0.45,     // 45% carbs
        fat: 0.3         // 30% fat
    },
    medical_diet: {
        protein: 0.25,   // 25% protein
        carbs: 0.45,     // 45% carbs
        fat: 0.3         // 30% fat
    }
}

// Fiber recommendations (grams per 1000 calories)
const FIBER_PER_1000_CALORIES = 14

export function calculateAge(birthdate: Date): number {
    const today = new Date()
    let age = today.getFullYear() - birthdate.getFullYear()
    const monthDiff = today.getMonth() - birthdate.getMonth()

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthdate.getDate())) {
        age--
    }

    return age
}

export function calculateBMR(metrics: UserMetrics): number {
    const age = calculateAge(metrics.birthdate)

    // Mifflin-St Jeor formula
    let bmr = 10 * metrics.weightKg + 6.25 * metrics.heightCm - 5 * age

    // Adjust for sex
    if (metrics.sex === 'male') {
        bmr += 5
    } else {
        bmr -= 161
    }

    return Math.round(bmr)
}

export function calculateTDEE(metrics: UserMetrics): number {
    const bmr = calculateBMR(metrics)
    const activityMultiplier = ACTIVITY_MULTIPLIERS[metrics.activityLevel]
    return Math.round(bmr * activityMultiplier)
}

export function calculateTargetCalories(metrics: UserMetrics): number {
    const tdee = calculateTDEE(metrics)
    const goalAdjustment = GOAL_ADJUSTMENTS[metrics.primaryGoal]
    const targetCalories = tdee + goalAdjustment

    // Ensure minimum calories for health
    const minCalories = metrics.sex === 'male' ? 1500 : 1200
    return Math.max(targetCalories, minCalories)
}

export function calculateMacros(metrics: UserMetrics): MacroTargets {
    const targetCalories = calculateTargetCalories(metrics)
    const ratios = MACRO_RATIOS[metrics.primaryGoal]

    // Calculate macros in grams
    const protein = Math.round((targetCalories * ratios.protein) / 4) // 4 cal/g
    const carbs = Math.round((targetCalories * ratios.carbs) / 4)     // 4 cal/g
    const fat = Math.round((targetCalories * ratios.fat) / 9)         // 9 cal/g

    // Calculate fiber (14g per 1000 calories minimum)
    const fiber = Math.round((targetCalories / 1000) * FIBER_PER_1000_CALORIES)

    return {
        calories: targetCalories,
        protein,
        carbs,
        fat,
        fiber
    }
}

// Adjust macros for specific dietary restrictions
export function adjustMacrosForDiet(macros: MacroTargets, dietStyle: string): MacroTargets {
    switch (dietStyle) {
        case 'keto':
            return {
                ...macros,
                carbs: Math.min(macros.carbs, 50), // Max 50g carbs for keto
                fat: Math.round((macros.calories - (macros.protein * 4) - (macros.carbs * 4)) / 9)
            }
        case 'low_carb':
            return {
                ...macros,
                carbs: Math.min(macros.carbs, 100), // Max 100g carbs
                fat: Math.round((macros.calories - (macros.protein * 4) - (macros.carbs * 4)) / 9)
            }
        case 'high_protein':
            return {
                ...macros,
                protein: Math.max(macros.protein, Math.round(macros.calories * 0.35 / 4)), // Min 35% protein
                carbs: Math.round((macros.calories - (macros.protein * 4) - (macros.fat * 9)) / 4)
            }
        default:
            return macros
    }
}

// Calculate weight change rate
export function calculateWeightChangeRate(metrics: UserMetrics): number {
    const tdee = calculateTDEE(metrics)
    const targetCalories = calculateTargetCalories(metrics)
    const calorieDifference = targetCalories - tdee

    // 7700 calories ≈ 1kg of fat
    const weeklyChange = (calorieDifference * 7) / 7700
    return Math.round(weeklyChange * 100) / 100 // Round to 2 decimal places
}

// Validate macro targets
export function validateMacros(macros: MacroTargets): boolean {
    const { calories, protein, carbs, fat } = macros

    // Check minimum requirements
    if (calories < 1000) return false
    if (protein < 50) return false
    if (carbs < 50) return false
    if (fat < 20) return false

    // Check maximum reasonable values
    if (calories > 5000) return false
    if (protein > 300) return false
    if (carbs > 800) return false
    if (fat > 200) return false

    // Verify total calories match
    const calculatedCalories = (protein * 4) + (carbs * 4) + (fat * 9)
    const difference = Math.abs(calories - calculatedCalories)

    return difference <= 50 // Allow 50 calorie tolerance
} 