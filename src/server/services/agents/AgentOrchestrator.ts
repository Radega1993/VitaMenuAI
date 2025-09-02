import type { PlanGenerationRequestV2, WeeklyPlanV2 } from '@/schemas/plan'
import { RecipeAgent } from './RecipeAgent'
import { ShoppingListAgent } from './ShoppingListAgent'
import { WeeklyPlanAgent } from './WeeklyPlanAgent'

export class AgentOrchestrator {
  private static instance: AgentOrchestrator
  private weeklyPlanAgent: WeeklyPlanAgent
  private recipeAgent: RecipeAgent
  private shoppingListAgent: ShoppingListAgent

  private constructor() {
    this.weeklyPlanAgent = WeeklyPlanAgent.getInstance()
    this.recipeAgent = RecipeAgent.getInstance()
    this.shoppingListAgent = ShoppingListAgent.getInstance()
  }

  static getInstance(): AgentOrchestrator {
    if (!AgentOrchestrator.instance) {
      AgentOrchestrator.instance = new AgentOrchestrator()
    }
    return AgentOrchestrator.instance
  }

  /**
   * Genera un plan nutricional completo usando todos los agentes
   */
  async generateCompletePlan(request: PlanGenerationRequestV2): Promise<WeeklyPlanV2> {
    console.log('🎯 Orquestador: Iniciando generación de plan completo')
    
    try {
      // Paso 1: Generar estructura del plan semanal
      console.log('📋 Paso 1: Generando estructura del plan')
      const planStructure = await this.weeklyPlanAgent.generatePlanStructure(request)
      
      // Paso 2: Generar recetas para cada comida
      console.log('🍳 Paso 2: Generando recetas individuales')
      const recipes = await this.generateAllRecipes(planStructure, request)
      
      // Paso 3: Generar lista de compra
      console.log('🛒 Paso 3: Generando lista de compra')
      const shoppingList = await this.shoppingListAgent.generateShoppingList(recipes)
      
      // Paso 4: Construir plan final
      console.log('🏗️ Paso 4: Construyendo plan final')
      const completePlan = this.buildCompletePlan(planStructure, recipes, shoppingList)
      
      console.log('✅ Orquestador: Plan completo generado exitosamente')
      return completePlan
      
    } catch (error) {
      console.error('❌ Orquestador: Error generando plan completo:', error)
      throw new Error('Error al generar plan completo: ' + (error as Error).message)
    }
  }

  /**
   * Genera todas las recetas para el plan semanal de forma optimizada
   */
  private async generateAllRecipes(planStructure: any, request: PlanGenerationRequestV2): Promise<any[]> {
    console.log('🚀 Generando recetas de forma optimizada...')
    
    // Generar todas las recetas en una sola llamada a la IA
    const allRecipes = await this.recipeAgent.generateMultipleRecipes(planStructure, request)
    
    // Agregar metadatos a cada receta
    const recipesWithMetadata = allRecipes.map((recipe: any, index: number) => {
      const dayIndex = Math.floor(index / request.mealsPerDay.length)
      const mealTypeIndex = index % request.mealsPerDay.length
      const day = planStructure.days[dayIndex]
      const mealType = request.mealsPerDay[mealTypeIndex]
      
      return {
        ...recipe,
        dayDate: day.date,
        mealType: mealType
      }
    })
    
    console.log(`✅ Generadas ${recipesWithMetadata.length} recetas en una sola operación`)
    return recipesWithMetadata
  }

  /**
   * Calcula el objetivo nutricional para una comida individual
   */
  private calculateMealNutritionTarget(dailyTarget: any, mealsPerDay: number): any {
    const factor = 1 / mealsPerDay
    
    return {
      kcal: Math.round(dailyTarget.kcal_per_day * factor),
      protein: Math.round(dailyTarget.macros_g_per_day.protein * factor),
      carbs: Math.round(dailyTarget.macros_g_per_day.carbs * factor),
      fat: Math.round(dailyTarget.macros_g_per_day.fat * factor)
    }
  }

  /**
   * Construye el plan final combinando todos los componentes
   */
  private buildCompletePlan(planStructure: any, recipes: any[], shoppingList: any): WeeklyPlanV2 {
    // Agrupar recetas por día usando la fecha almacenada en la receta
    const daysWithMeals = planStructure.days.map((day: any) => {
      const dayRecipes = recipes.filter(recipe => recipe.dayDate === day.date)
      
      return {
        date: day.date,
        meals: dayRecipes
      }
    })
    
    // Construir plan final
    const completePlan: WeeklyPlanV2 = {
      version: planStructure.version,
      locale: planStructure.locale,
      timezone: planStructure.timezone,
      week_start_date: planStructure.week_start_date,
      servings_default: planStructure.servings_default,
      meals_per_day: planStructure.meals_per_day,
      constraints_summary: planStructure.constraints_summary,
      nutrition_target: planStructure.nutrition_target,
      days: daysWithMeals
    }
    
    return completePlan
  }

  /**
   * Extrae la fecha de una receta (helper para agrupar por día)
   */
  private extractDateFromRecipe(recipe: any): string {
    // Usar la fecha almacenada en la receta
    return recipe.dayDate || new Date().toISOString().split('T')[0]
  }
} 