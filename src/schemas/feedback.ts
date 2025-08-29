import { z } from 'zod'

// Weekly feedback schema
export const weeklyFeedbackSchema = z.object({
    weekRating: z.enum(['4', '3', '2', '1']), // 4=Excelente, 3=Bien, 2=Regular, 1=Mala
    planAdherence: z.enum(['full', 'partial', 'no']),
    issues: z.array(z.enum([
        'too_time_consuming',
        'too_expensive',
        'ingredients_unavailable',
        'portion_too_small',
        'portion_too_big',
        'taste_not_matched',
        'other'
    ])).optional(),
    issuesOther: z.string().max(400).optional(),
    suggestedChanges: z.array(z.enum([
        'faster_recipes',
        'cheaper',
        'more_variety',
        'simpler_steps',
        'more_protein',
        'lower_carbs'
    ])).optional(),
})

export type WeeklyFeedback = z.infer<typeof weeklyFeedbackSchema>

// Recipe feedback schema
export const recipeFeedbackSchema = z.object({
    recipeId: z.string(),
    likeLevel: z.enum(['5', '4', '3', '2', '1']), // 5=Me encantó, 4=Me gustó, 3=Normal, 2=No me gustó, 1=Nunca más
    blockFuture: z.boolean().optional(),
    blockIngredients: z.array(z.string().max(40)).max(30).optional(),
    prepTimeRealMin: z.number().min(1).max(240).optional(),
    comment: z.string().max(400).optional(),
})

export type RecipeFeedback = z.infer<typeof recipeFeedbackSchema>

// Progress check-in schema
export const progressCheckinSchema = z.object({
    weightKgNow: z.number().min(30).max(300),
    energyLevel: z.enum(['5', '4', '3', '2', '1']), // 5=Muy alta, 4=Alta, 3=Media, 2=Baja, 1=Muy baja
    satietyLevel: z.enum(['5', '4', '3', '2', '1']), // 5=Siempre saciado, 4=Casi siempre, 3=A ratos, 2=Poca, 1=Nada
    autoAdjustPermission: z.boolean().optional(),
})

export type ProgressCheckin = z.infer<typeof progressCheckinSchema>

// Feedback form data schema (matches the form structure)
export const feedbackFormSchema = z.object({
    // Weekly feedback
    'feedback.week.rating': z.enum(['4', '3', '2', '1']).optional(),
    'feedback.week.adherence': z.enum(['full', 'partial', 'no']).optional(),
    'feedback.week.issues': z.array(z.enum([
        'too_time_consuming',
        'too_expensive',
        'ingredients_unavailable',
        'portion_too_small',
        'portion_too_big',
        'taste_not_matched',
        'other'
    ])).optional(),
    'feedback.week.issues_other': z.string().max(400).optional(),
    'feedback.week.suggested_changes': z.array(z.enum([
        'faster_recipes',
        'cheaper',
        'more_variety',
        'simpler_steps',
        'more_protein',
        'lower_carbs'
    ])).optional(),

    // Recipe feedback
    'feedback.recipe.recipe_id': z.string().optional(),
    'feedback.recipe.like_level': z.enum(['5', '4', '3', '2', '1']).optional(),
    'feedback.recipe.block_recipe': z.boolean().optional(),
    'feedback.recipe.block_ingredients': z.array(z.string().max(40)).max(30).optional(),
    'feedback.recipe.prep_time_real_min': z.number().min(1).max(240).optional(),
    'feedback.recipe.comment': z.string().max(400).optional(),

    // Progress check-in
    'progress.weight_kg': z.number().min(30).max(300).optional(),
    'progress.energy': z.enum(['5', '4', '3', '2', '1']).optional(),
    'progress.satiety': z.enum(['5', '4', '3', '2', '1']).optional(),
    'progress.auto_adjust_allowed': z.boolean().optional(),
})

export type FeedbackFormData = z.infer<typeof feedbackFormSchema>

// Feedback type enum
export const feedbackTypeSchema = z.enum(['weekly', 'recipe', 'progress'])
export type FeedbackType = z.infer<typeof feedbackTypeSchema>

// Database feedback schema
export const dbFeedbackSchema = z.object({
    id: z.string(),
    userId: z.string(),
    type: feedbackTypeSchema,
    data: z.record(z.string(), z.unknown()), // Flexible JSON data
    createdAt: z.date(),
})

export type DbFeedback = z.infer<typeof dbFeedbackSchema> 