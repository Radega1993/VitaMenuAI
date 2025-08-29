import { z } from 'zod'

// Personal data schemas
export const birthdateSchema = z.date().min(new Date('1900-01-01'))
export const sexSchema = z.enum(['male', 'female', 'other', 'na'])
export const heightCmSchema = z.number().min(100).max(250)
export const weightKgSchema = z.number().min(30).max(300)
export const activityLevelSchema = z.enum(['sedentary', 'light', 'moderate', 'active', 'very_active'])

// Goal schemas
export const primaryGoalSchema = z.enum(['fat_loss', 'maintenance', 'muscle_gain', 'health_energy', 'medical_diet'])
export const secondaryGoalsSchema = z.array(z.enum(['digestion', 'lower_sugar', 'higher_fiber', 'sport_performance'])).max(3)

// Diet schemas
export const dietStyleSchema = z.enum(['omnivore', 'vegetarian', 'vegan', 'pescetarian', 'flexitarian', 'keto', 'mediterranean', 'other'])
export const allergiesSchema = z.array(z.enum(['gluten', 'lactose', 'nuts', 'soy', 'egg', 'fish_shellfish', 'sesame', 'none', 'other']))

// Cooking schemas
export const maxTimePerMealSchema = z.enum(['10', '20', '30', '45'])
export const skillLevelSchema = z.enum(['beginner', 'intermediate', 'advanced'])
export const equipmentSchema = z.array(z.enum(['microwave', 'basic_stove', 'oven', 'robot', 'airfryer'])).min(1)

// Logistics schemas
export const servingsDefaultSchema = z.number().min(1).max(8)
export const budgetLevelSchema = z.enum(['low', 'medium', 'high'])
export const shoppingPlaceSchema = z.array(z.enum(['supermarket', 'bio', 'online', 'mixed']))

// Taste schemas
export const favoriteCuisinesSchema = z.array(z.enum(['mediterranean', 'asian', 'mexican', 'indian', 'american', 'arabic', 'international'])).max(4)
export const preferredFlavorsSchema = z.array(z.enum(['sweet', 'salty', 'spicy', 'acid']))
export const avoidFlavorsSchema = z.array(z.enum(['spicy', 'bitter', 'very_sweet']))

// Delivery schemas
export const mealsPerDaySchema = z.array(z.enum(['breakfast', 'lunch', 'dinner'])).min(1).max(3)
export const timezoneSchema = z.string()
export const emailDayOfWeekSchema = z.number().min(0).max(6)
export const emailHourSchema = z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
export const deliveryFormatsSchema = z.array(z.enum(['email', 'pdf', 'web'])).min(1)

// Consent schemas
export const gdprConsentSchema = z.boolean()
export const marketingConsentSchema = z.boolean()

// Main profile schema
export const profileSchema = z.object({
    // Personal data
    birthdate: birthdateSchema.optional(),
    sex: sexSchema.optional(),
    heightCm: heightCmSchema.optional(),
    weightKg: weightKgSchema.optional(),
    targetWeightKg: weightKgSchema.optional(),
    activityLevel: activityLevelSchema.optional(),

    // Goals
    primaryGoal: primaryGoalSchema.optional(),
    medicalNotes: z.string().max(500).optional(),
    secondaryGoals: secondaryGoalsSchema.optional(),

    // Diet preferences
    dietStyle: dietStyleSchema.optional(),
    dietStyleOther: z.string().max(120).optional(),
    allergies: allergiesSchema.optional(),
    allergiesOther: z.string().max(300).optional(),
    exclusions: z.array(z.string().max(40)).max(30).optional(),

    // Cooking preferences
    maxTimePerMeal: maxTimePerMealSchema.optional(),
    skillLevel: skillLevelSchema.optional(),
    equipment: equipmentSchema.optional(),

    // Logistics
    servingsDefault: servingsDefaultSchema.optional(),
    batchCooking: z.boolean().optional(),
    budgetLevel: budgetLevelSchema.optional(),
    shoppingPlace: shoppingPlaceSchema.optional(),

    // Taste preferences
    favoriteCuisines: favoriteCuisinesSchema.optional(),
    favoriteDishes: z.array(z.string().max(40)).max(20).optional(),
    preferredFlavors: preferredFlavorsSchema.optional(),
    avoidFlavors: avoidFlavorsSchema.optional(),

    // Delivery preferences
    mealsPerDay: mealsPerDaySchema.optional(),
    timezone: timezoneSchema.optional(),
    emailDayOfWeek: emailDayOfWeekSchema.optional(),
    emailHour: emailHourSchema.optional(),
    deliveryFormats: deliveryFormatsSchema.optional(),

    // Consent
    gdprConsent: gdprConsentSchema.optional(),
    marketingConsent: marketingConsentSchema.optional(),
})

export type Profile = z.infer<typeof profileSchema>

// Partial profile for updates
export const profileUpdateSchema = profileSchema.partial()

// Onboarding form data schema
export const onboardingFormSchema = z.object({
    // Personal section
    'profile.birthdate': birthdateSchema.optional(),
    'profile.sex': sexSchema.optional(),
    'profile.height_cm': heightCmSchema.optional(),
    'profile.weight_kg': weightKgSchema.optional(),
    'profile.target_weight_kg': weightKgSchema.optional(),
    'profile.activity_level': activityLevelSchema.optional(),

    // Goal section
    'goal.primary': primaryGoalSchema.optional(),
    'goal.medical_notes': z.string().max(500).optional(),
    'goal.secondary': secondaryGoalsSchema.optional(),

    // Diet section
    'diet.style': dietStyleSchema.optional(),
    'diet.style_other': z.string().max(120).optional(),
    'diet.allergies': allergiesSchema.optional(),
    'diet.allergies_other': z.string().max(300).optional(),
    'diet.exclusions': z.array(z.string().max(40)).max(30).optional(),

    // Cooking section
    'cook.time_max_min': maxTimePerMealSchema.optional(),
    'cook.skill_level': skillLevelSchema.optional(),
    'cook.equipment': equipmentSchema.optional(),

    // Logistics section
    'plan.servings_default': servingsDefaultSchema.optional(),
    'plan.batch_cooking': z.boolean().optional(),
    'plan.budget_level': budgetLevelSchema.optional(),
    'plan.shopping_place': shoppingPlaceSchema.optional(),

    // Taste section
    'taste.cuisines': favoriteCuisinesSchema.optional(),
    'taste.favorite_dishes': z.array(z.string().max(40)).max(20).optional(),
    'taste.flavors_preferred': preferredFlavorsSchema.optional(),
    'taste.flavors_avoid': avoidFlavorsSchema.optional(),

    // Delivery section
    'plan.meals_per_day': mealsPerDaySchema.optional(),
    'delivery.timezone': timezoneSchema.optional(),
    'delivery.email_dow': emailDayOfWeekSchema.optional(),
    'delivery.email_hour': emailHourSchema.optional(),
    'delivery.formats': deliveryFormatsSchema.optional(),

    // Consent section
    'consent.gdpr': gdprConsentSchema.optional(),
    'consent.marketing': marketingConsentSchema.optional(),
})

export type OnboardingFormData = z.infer<typeof onboardingFormSchema> 