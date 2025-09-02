import type { PlanGenerationRequestV2 } from '@/schemas/plan'
import type { Profile } from '@/schemas/profile'
import { adjustMacrosForDiet, calculateMacros, type MacroTargets } from '@/server/lib/macros'

interface WeeklyPlanStructure {
  version: string
  locale: string
  timezone: string
  week_start_date: string
  servings_default: number
  meals_per_day: string[]
  constraints_summary: {
    diet: string
    excluded_ingredients: string[]
    allergens_avoided: string[]
    max_time_per_meal_min: number
    budget_level: string
  }
  nutrition_target: {
    kcal_per_day: number
    macros_g_per_day: {
      protein: number
      carbs: number
      fat: number
    }
  }
  days: Array<{
    date: string
    meal_types: string[]
  }>
}

export class WeeklyPlanAgent {
  private static instance: WeeklyPlanAgent

  private constructor() {}

  static getInstance(): WeeklyPlanAgent {
    if (!WeeklyPlanAgent.instance) {
      WeeklyPlanAgent.instance = new WeeklyPlanAgent()
    }
    return WeeklyPlanAgent.instance
  }

  /**
   * Genera la estructura del plan semanal
   */
  async generatePlanStructure(request: PlanGenerationRequestV2): Promise<WeeklyPlanStructure> {
    console.log('📋 Agente Planificador: Generando estructura del plan semanal')
    
    // Calcular macros basados en el perfil
    const macros = this.calculateUserMacros(request.profile)
    
    // Generar fechas de la semana
    const weekDates = this.generateWeekDates()
    
    // Crear estructura del plan altamente personalizada
    const planStructure: WeeklyPlanStructure = {
      version: "1.0.0",
      locale: "es-ES",
      timezone: (request.profile as any).timezone || "Europe/Madrid",
      week_start_date: weekDates[0],
      servings_default: request.profile.servingsDefault || 1,
      meals_per_day: request.profile.mealsPerDay || ["breakfast", "lunch", "dinner"],
      constraints_summary: {
        diet: request.profile.dietStyle || "omnivore",
        excluded_ingredients: request.profile.exclusions || [],
        allergens_avoided: request.profile.allergies || [],
        max_time_per_meal_min: Number(request.profile.maxTimePerMeal) || 30,
        budget_level: request.profile.budgetLevel || "medium"
      },
      nutrition_target: {
        kcal_per_day: macros.calories,
        macros_g_per_day: {
          protein: macros.protein,
          carbs: macros.carbs,
          fat: macros.fat
        }
      },
      days: weekDates.map(date => ({
        date,
        meal_types: request.profile.mealsPerDay || ["breakfast", "lunch", "dinner"]
      }))
    }

    // Log detallado del plan generado
    console.log('📊 Plan personalizado generado para:')
    console.log(`   - Usuario: ${request.profile.sex === 'male' ? 'Hombre' : 'Mujer'}, ${request.profile.birthdate ? this.calculateAge(request.profile.birthdate) : 'No especificado'} años`)
    console.log(`   - Objetivo: ${request.profile.primaryGoal}`)
    console.log(`   - Actividad: ${request.profile.activityLevel}`)
    console.log(`   - Dieta: ${request.profile.dietStyle}`)
    console.log(`   - Alergias: ${request.profile.allergies?.join(', ') || 'Ninguna'}`)
    console.log(`   - Tiempo máximo: ${request.profile.maxTimePerMeal} min`)
    console.log(`   - Presupuesto: ${request.profile.budgetLevel}`)
    console.log(`   - Calorías objetivo: ${macros.calories} kcal/día`)

    console.log('✅ Agente Planificador: Estructura del plan generada exitosamente')
    return planStructure
  }

  /**
   * Calcula macros del usuario basados en su perfil
   */
  private calculateUserMacros(profile: Partial<Profile>): MacroTargets {
    if (!profile.birthdate || !profile.sex || !profile.heightCm || !profile.weightKg || !profile.activityLevel || !profile.primaryGoal) {
      console.warn('⚠️ Perfil incompleto, usando macros por defecto')
      // Retornar macros por defecto si el perfil está incompleto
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

    // Ajustar por estilo de dieta si se especifica
    if (profile.dietStyle) {
      macros = adjustMacrosForDiet(macros, profile.dietStyle)
    }

    // Ajustes adicionales basados en objetivos específicos
    macros = this.adjustMacrosForGoal(macros, profile.primaryGoal, profile.secondaryGoals as any)

    console.log(`📊 Macros calculados: ${macros.calories} kcal, P:${macros.protein}g, C:${macros.carbs}g, F:${macros.fat}g`)
    
    return macros
  }

  /**
   * Ajusta macros basándose en objetivos específicos del usuario
   */
  private adjustMacrosForGoal(macros: MacroTargets, primaryGoal: string | null, secondaryGoals: string[] | null): MacroTargets {
    const adjustedMacros = { ...macros }

    // Ajustes por objetivo principal
    switch (primaryGoal) {
      case 'fat_loss':
        adjustedMacros.calories = Math.round(macros.calories * 0.85) // 15% déficit
        adjustedMacros.protein = Math.round(macros.protein * 1.2)   // 20% más proteína
        adjustedMacros.carbs = Math.round(macros.carbs * 0.8)       // 20% menos carbohidratos
        break
      
      case 'muscle_gain':
        adjustedMacros.calories = Math.round(macros.calories * 1.1)  // 10% superávit
        adjustedMacros.protein = Math.round(macros.protein * 1.3)   // 30% más proteína
        adjustedMacros.carbs = Math.round(macros.carbs * 1.1)       // 10% más carbohidratos
        break
      
      case 'health_energy':
        adjustedMacros.protein = Math.round(macros.protein * 1.1)   // 10% más proteína
        adjustedMacros.fiber = Math.round(macros.fiber * 1.2)       // 20% más fibra
        break
      
      case 'maintenance':
      default:
        // Mantener macros calculados
        break
    }

    // Ajustes por metas secundarias
    if (secondaryGoals) {
      if (secondaryGoals.includes('sport_performance')) {
        adjustedMacros.carbs = Math.round(adjustedMacros.carbs * 1.15) // 15% más carbohidratos
        adjustedMacros.calories = Math.round(adjustedMacros.calories * 1.05) // 5% más calorías
      }
      
      if (secondaryGoals.includes('higher_fiber')) {
        adjustedMacros.fiber = Math.round(adjustedMacros.fiber * 1.3) // 30% más fibra
      }
      
      if (secondaryGoals.includes('lower_sugar')) {
        adjustedMacros.carbs = Math.round(adjustedMacros.carbs * 0.9) // 10% menos carbohidratos
      }
    }

    return adjustedMacros
  }

  /**
   * Calcula la edad del usuario
   */
  private calculateAge(birthdate: Date): number {
    const today = new Date()
    const birth = new Date(birthdate)
    let age = today.getFullYear() - birth.getFullYear()
    const monthDiff = today.getMonth() - birth.getMonth()
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--
    }
    
    return age
  }

  /**
   * Genera las fechas de la semana actual
   */
  private generateWeekDates(): string[] {
    const today = new Date()
    const monday = new Date(today)
    const dayOfWeek = today.getDay()
    const diff = today.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1) // Ajustar para que lunes sea 1
    
    monday.setDate(diff)
    
    const dates: string[] = []
    for (let i = 0; i < 7; i++) {
      const date = new Date(monday)
      date.setDate(monday.getDate() + i)
      dates.push(date.toISOString().split('T')[0])
    }
    
    return dates
  }
} 