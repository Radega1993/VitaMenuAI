import type { PlanGenerationRequestV2, WeeklyPlanV2 } from '@/schemas/plan'
import { weeklyPlanV2Schema } from '@/schemas/plan'
import type { Profile } from '@/schemas/profile'
import { aiService } from './ai'

/**
 * Servicio especializado para la generación de planes nutricionales
 */
export class NutritionPlanGenerator {
  private static instance: NutritionPlanGenerator

  private constructor() {}

  static getInstance(): NutritionPlanGenerator {
    if (!NutritionPlanGenerator.instance) {
      NutritionPlanGenerator.instance = new NutritionPlanGenerator()
    }
    return NutritionPlanGenerator.instance
  }

  /**
   * Genera un plan nutricional semanal completo
   */
  async generateNutritionPlan(request: PlanGenerationRequestV2): Promise<WeeklyPlanV2> {
    console.log('Generando plan nutricional para perfil:', request.profile)

    try {
      // Validar el perfil del usuario
      this.validateUserProfile(request.profile)

      // Generar el plan usando el servicio de IA
      const plan = await aiService.generateWeeklyPlanV2(request)

      // Validar el plan generado
      const validation = weeklyPlanV2Schema.safeParse(plan)
      if (!validation.success) {
        console.error('Validación del plan nutricional falló:', validation.error)
        throw new Error('Error al generar plan nutricional válido')
      }

      // Calcular y validar totales nutricionales
      this.validateNutritionTotals(plan)

      console.log('Plan nutricional generado exitosamente')
      return validation.data
    } catch (error) {
      console.error('Error generando plan nutricional:', error)
      throw new Error('Error al generar plan nutricional: ' + (error as Error).message)
    }
  }

  /**
   * Valida que el perfil del usuario tenga la información mínima necesaria
   */
  private validateUserProfile(profile: Partial<Profile>): void {
    const requiredFields = ['dietStyle', 'allergies', 'exclusions', 'maxTimePerMeal', 'skillLevel', 'budgetLevel']
    const missingFields = requiredFields.filter(field => !profile[field as keyof Profile])

    if (missingFields.length > 0) {
      console.warn('Campos faltantes en el perfil del usuario:', missingFields)
    }
  }

  /**
   * Valida que los totales nutricionales del plan sean coherentes
   */
  private validateNutritionTotals(plan: WeeklyPlanV2): void {
    const target = plan.nutrition_target
    let totalKcal = 0
    let totalProtein = 0
    let totalCarbs = 0
    let totalFat = 0

    // Calcular totales del plan
    plan.days.forEach(day => {
      day.meals.forEach(meal => {
        const recipe = meal.recipe
        totalKcal += recipe.kcal_per_serv * recipe.servings
        totalProtein += recipe.macros_per_serv_g.protein * recipe.servings
        totalCarbs += recipe.macros_per_serv_g.carbs * recipe.servings
        totalFat += recipe.macros_per_serv_g.fat * recipe.servings
      })
    })

    // Calcular promedios diarios
    const avgKcal = Math.round(totalKcal / 7)
    const avgProtein = Math.round(totalProtein / 7)
    const avgCarbs = Math.round(totalCarbs / 7)
    const avgFat = Math.round(totalFat / 7)

    // Validar que estén dentro de rangos razonables (±15%)
    const tolerance = 0.15
    const kcalDiff = Math.abs(avgKcal - target.kcal_per_day) / target.kcal_per_day
    const proteinDiff = Math.abs(avgProtein - target.macros_g_per_day.protein) / target.macros_g_per_day.protein
    const carbsDiff = Math.abs(avgCarbs - target.macros_g_per_day.carbs) / target.macros_g_per_day.carbs
    const fatDiff = Math.abs(avgFat - target.macros_g_per_day.fat) / target.macros_g_per_day.fat

    if (kcalDiff > tolerance || proteinDiff > tolerance || carbsDiff > tolerance || fatDiff > tolerance) {
      console.warn('Los totales nutricionales del plan están fuera del rango esperado:', {
        target: target,
        actual: { kcal: avgKcal, protein: avgProtein, carbs: avgCarbs, fat: avgFat },
        differences: { kcal: kcalDiff, protein: proteinDiff, carbs: carbsDiff, fat: fatDiff }
      })
    }
  }

  /**
   * Genera un plan de ejemplo para testing
   */
  async generateExamplePlan(): Promise<WeeklyPlanV2> {
    const exampleRequest: PlanGenerationRequestV2 = {
      profile: {
        dietStyle: 'omnivore',
        allergies: ['lactose'],
        exclusions: ['berenjena'],
        maxTimePerMeal: '30',
        skillLevel: 'intermediate',
        budgetLevel: 'medium',
        servingsDefault: 3,
        mealsPerDay: ['breakfast', 'lunch', 'dinner'],
      },
      weekStartDate: new Date('2025-09-01'),
      mealsPerDay: ['breakfast', 'lunch', 'dinner'],
      locale: 'es-ES',
      timezone: 'Europe/Madrid',
    }

    return this.generateNutritionPlan(exampleRequest)
  }

  /**
   * Regenera un día específico del plan
   */
  async regenerateDay(plan: WeeklyPlanV2, dayIndex: number, profile: Partial<Profile>): Promise<WeeklyPlanV2> {
    if (dayIndex < 0 || dayIndex >= 7) {
      throw new Error('Índice de día inválido')
    }

    try {
      // Crear una solicitud para regenerar solo ese día
      const request: PlanGenerationRequestV2 = {
        profile,
        weekStartDate: new Date(plan.week_start_date),
        mealsPerDay: plan.meals_per_day,
        locale: plan.locale,
        timezone: plan.timezone,
      }

      // Generar un nuevo plan completo
      const newPlan = await this.generateNutritionPlan(request)

      // Reemplazar solo el día específico
      const updatedPlan = { ...plan }
      updatedPlan.days[dayIndex] = newPlan.days[dayIndex]

      // Recalcular totales del día
      const day = updatedPlan.days[dayIndex]
      let dayKcal = 0
      let dayProtein = 0
      let dayCarbs = 0
      let dayFat = 0

      day.meals.forEach(meal => {
        const recipe = meal.recipe
        dayKcal += recipe.kcal_per_serv * recipe.servings
        dayProtein += recipe.macros_per_serv_g.protein * recipe.servings
        dayCarbs += recipe.macros_per_serv_g.carbs * recipe.servings
        dayFat += recipe.macros_per_serv_g.fat * recipe.servings
      })

      day.daily_estimates = {
        kcal_total: Math.round(dayKcal),
        macros_g_total: {
          protein: Math.round(dayProtein),
          carbs: Math.round(dayCarbs),
          fat: Math.round(dayFat),
        }
      }

      return updatedPlan
    } catch (error) {
      console.error('Error regenerando día del plan:', error)
      throw new Error('Error al regenerar día del plan: ' + (error as Error).message)
    }
  }

  /**
   * Optimiza un plan existente basado en feedback del usuario
   */
  async optimizePlan(plan: WeeklyPlanV2, feedback: {
    dislikedRecipes?: string[]
    preferredCuisines?: string[]
    timeConstraints?: number
    budgetAdjustment?: 'lower' | 'same' | 'higher'
  }): Promise<WeeklyPlanV2> {
    try {
      // Crear un perfil optimizado basado en el feedback
      const optimizedProfile: Partial<Profile> = {
        dietStyle: plan.constraints_summary.diet as any,
        allergies: plan.constraints_summary.allergens_avoided as any,
        exclusions: plan.constraints_summary.excluded_ingredients,
        maxTimePerMeal: (feedback.timeConstraints?.toString() || '30') as '10' | '20' | '30' | '45',
        budgetLevel: feedback.budgetAdjustment === 'lower' ? 'low' : 
                    feedback.budgetAdjustment === 'higher' ? 'high' : 'medium',
        servingsDefault: plan.servings_default,
        mealsPerDay: plan.meals_per_day,
      }

      // Generar un nuevo plan optimizado
      const request: PlanGenerationRequestV2 = {
        profile: optimizedProfile,
        weekStartDate: new Date(plan.week_start_date),
        mealsPerDay: plan.meals_per_day,
        locale: plan.locale,
        timezone: plan.timezone,
      }

      return this.generateNutritionPlan(request)
    } catch (error) {
      console.error('Error optimizando plan:', error)
      throw new Error('Error al optimizar plan: ' + (error as Error).message)
    }
  }
}

export const nutritionPlanGenerator = NutritionPlanGenerator.getInstance() 