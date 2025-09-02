import type { PlanGenerationRequestV2, WeeklyPlanV2 } from '@/schemas/plan'
import type { Profile } from '@/schemas/profile'
import { prisma } from '@/server/db/prisma'
import { AgentOrchestrator } from './agents'

/**
 * Servicio para manejar planes semanales
 */
export class WeeklyPlanService {
  private static instance: WeeklyPlanService
  private agentOrchestrator: AgentOrchestrator

  private constructor() {
    this.agentOrchestrator = AgentOrchestrator.getInstance()
  }

  static getInstance(): WeeklyPlanService {
    if (!WeeklyPlanService.instance) {
      WeeklyPlanService.instance = new WeeklyPlanService()
    }
    return WeeklyPlanService.instance
  }

  /**
   * Obtiene el plan actual del usuario
   */
  async getCurrentPlan(userId: string): Promise<any> {
    try {
      console.log(`🔍 Buscando plan para usuario: ${userId}`)
      
      // Verificar que el usuario existe y tiene perfil
      const user = await prisma.user.findUnique({
        where: { id: userId },
        include: { profile: true }
      })

      if (!user) {
        console.error(`❌ Usuario no encontrado en base de datos: ${userId}`)
        throw new Error('Usuario no encontrado')
      }

      if (!user.profile) {
        throw new Error('Usuario no tiene perfil. Complete el onboarding primero.')
      }

      console.log(`✅ Usuario ${userId} tiene perfil completo`)

      // Obtener el plan de la semana actual
      const now = new Date()
      const weekStart = this.getWeekStart(now)
      
      console.log(`📅 Buscando plan para semana que empieza: ${weekStart.toISOString()}`)
      
      // Buscar plan por userId y ordenar por fecha de creación (más reciente primero)
      const plan = await prisma.weeklyPlan.findFirst({
        where: { userId },
        orderBy: { createdAt: 'desc' },
        include: {
          meals: {
            orderBy: [
              { dayIndex: 'asc' },
              { mealType: 'asc' }
            ]
          },
          shoppingList: true
        }
      })

      if (plan) {
        console.log(`✅ Plan encontrado para usuario ${userId}`)
        return plan
      }

      console.log(`ℹ️ Plan no encontrado para usuario ${userId} - No se generará automáticamente`)
      
      // NO generar plan automáticamente - solo retornar null
      return null
      
    } catch (error) {
      console.error('❌ Error obteniendo plan actual:', error)
      throw new Error('Error al obtener plan semanal: ' + (error as Error).message)
    }
  }

  /**
   * Crea un plan para la semana actual
   */
  async createPlanForCurrentWeek(userId: string): Promise<any> {
    try {
      console.log(`Creando plan automático para usuario ${userId}`)
      
      // Obtener perfil del usuario
      const profile = await prisma.profile.findUnique({
        where: { userId }
      })

      if (!profile) {
        throw new Error('Perfil de usuario no encontrado')
      }

      // Verificar que el perfil esté completo
      if (!this.isProfileComplete(profile)) {
        throw new Error('Perfil de usuario incompleto. Complete el onboarding primero.')
      }

      // Usar el nuevo sistema de agentes para generar el plan
      const request = this.mapProfileToRequest(profile)
      console.log('🎯 Usando sistema de agentes para generar plan...')
      
      const aiPlan = await this.agentOrchestrator.generateCompletePlan(request)
      
      // Guardar el plan en la base de datos (upsert maneja automáticamente los conflictos)
      const savedPlan = await this.savePlanToDatabase(userId, aiPlan)
      
      console.log(`✅ Plan creado exitosamente para usuario ${userId}`)
      return savedPlan
      
    } catch (error) {
      console.error('❌ Error creando plan automático:', error)
      throw new Error('Error al crear plan semanal: ' + (error as Error).message)
    }
  }

  /**
   * Regenera el plan para una semana específica
   */
  async regeneratePlan(userId: string, weekStartDate?: Date): Promise<any> {
    try {
      console.log(`🔄 Regenerando plan para usuario ${userId}`)
      
      // Eliminar plan existente si existe
      if (weekStartDate) {
        await prisma.weeklyPlan.deleteMany({
          where: {
            userId,
            weekStartDate
          }
        })
      }

      // Crear nuevo plan
      return await this.createPlanForCurrentWeek(userId)
      
    } catch (error) {
      console.error('❌ Error regenerando plan:', error)
      throw new Error('Error al regenerar plan semanal: ' + (error as Error).message)
    }
  }

  /**
   * Guarda el plan generado por IA en la base de datos
   */
  private async savePlanToDatabase(userId: string, aiPlan: any): Promise<any> {
    try {
      console.log('💾 Guardando plan en base de datos...')
      
      const weekStart = new Date(aiPlan.week_start_date)
      
      // Usar upsert para manejar automáticamente los conflictos de constraint único
      const weeklyPlan = await prisma.weeklyPlan.upsert({
        where: {
          userId_weekStartDate: {
            userId,
            weekStartDate: weekStart
          }
        },
        update: {
          // Solo actualizar campos que existen en el modelo
          status: 'active'
        },
        create: {
          // Solo crear campos que existen en el modelo
          userId,
          weekStartDate: weekStart,
          status: 'active'
        }
      })

      // Eliminar comidas existentes antes de crear nuevas
      await prisma.meal.deleteMany({
        where: {
          planId: weeklyPlan.id
        }
      })
      console.log(`🗑️ Comidas existentes eliminadas para el plan ${weeklyPlan.id}`)

      // Crear las comidas
      const meals = []
      for (const day of aiPlan.days) {
        for (const meal of day.meals) {
          // Los agentes generan recetas individuales con la interfaz Recipe
          const mealType = this.determineMealType(day.meals.indexOf(meal))
          const dayIndex = this.getDayIndexFromDate(day.date)
          
          // Usar upsert para manejar automáticamente los conflictos de constraint único
          const createdMeal = await prisma.meal.upsert({
            where: {
              planId_dayIndex_mealType: {
                planId: weeklyPlan.id,
                dayIndex: dayIndex,
                mealType: mealType
              }
            },
            update: {
              // Actualizar si existe - usar solo campos que existen en el modelo
              recipeName: meal.name || 'Receta personalizada',
              prepTimeMinutes: meal.prep_time_min || 30,
              difficulty: 'intermediate',
              calories: meal.nutrition?.kcal || 300,
              protein: meal.nutrition?.protein || 20,
              carbs: meal.nutrition?.carbs || 30,
              fat: meal.nutrition?.fat || 10,
              ingredients: meal.ingredients || [],
              instructions: meal.steps || ['Preparar según preferencias']
            },
            create: {
              // Crear si no existe - usar solo campos que existen en el modelo
              planId: weeklyPlan.id,
              dayIndex: dayIndex,
              mealType: mealType,
              recipeName: meal.name || 'Receta personalizada',
              prepTimeMinutes: meal.prep_time_min || 30,
              difficulty: 'intermediate',
              calories: meal.nutrition?.kcal || 300,
              protein: meal.nutrition?.protein || 20,
              carbs: meal.nutrition?.carbs || 30,
              fat: meal.nutrition?.fat || 10,
              ingredients: meal.ingredients || [],
              instructions: meal.steps || ['Preparar según preferencias']
            }
          })
          
          meals.push(createdMeal)
        }
      }

      // Eliminar lista de compra existente antes de crear nueva
      await prisma.shoppingList.deleteMany({
        where: {
          planId: weeklyPlan.id
        }
      })
      console.log(`🗑️ Lista de compra existente eliminada para el plan ${weeklyPlan.id}`)

      // Generar lista de compra
      const shoppingList = await this.generateShoppingList(weeklyPlan.id, aiPlan)

      console.log(`✅ Plan guardado: ${meals.length} comidas, lista de compra con ${shoppingList.items.length} items`)
      
      // Calcular totales nutricionales del plan
      const totalCalories = meals.reduce((sum, meal) => sum + (meal.calories || 0), 0)
      const totalProtein = meals.reduce((sum, meal) => sum + (meal.protein || 0), 0)
      const totalCarbs = meals.reduce((sum, meal) => sum + (meal.carbs || 0), 0)
      const totalFat = meals.reduce((sum, meal) => sum + (meal.fat || 0), 0)
      
      // Actualizar el plan con los totales calculados
      const updatedPlan = await prisma.weeklyPlan.update({
        where: { id: weeklyPlan.id },
        data: {
          totalCalories,
          totalProtein,
          totalCarbs,
          totalFat
        }
      })
      
      return {
        ...updatedPlan,
        meals,
        shoppingList
      }
      
    } catch (error) {
      console.error('❌ Error guardando plan en BD:', error)
      throw new Error('Error al guardar plan en base de datos: ' + (error as Error).message)
    }
  }

  /**
   * Genera lista de compra a partir del plan
   */
  private async generateShoppingList(planId: string, aiPlan: WeeklyPlanV2): Promise<any> {
    try {
      // Extraer todos los ingredientes de todas las comidas
      const allIngredients = []
      for (const day of aiPlan.days) {
        for (const meal of day.meals) {
          // Los agentes generan recetas individuales con la interfaz Recipe
          // meal es directamente un objeto Recipe, no meal.recipe
          const mealAsAny = meal as any
          if (mealAsAny.ingredients && Array.isArray(mealAsAny.ingredients)) {
            for (const ingredient of mealAsAny.ingredients) {
              allIngredients.push({
                name: ingredient.name,
                quantity: ingredient.quantity, // Según interfaz Recipe
                unit: ingredient.unit
              })
            }
          }
        }
      }

      // Consolidar ingredientes (sumar cantidades del mismo ingrediente)
      const consolidatedIngredients = this.consolidateIngredients(allIngredients)
      
      // Categorizar ingredientes
      const categorizedItems = this.categorizeIngredients(consolidatedIngredients)
      
      // Crear lista de compra en BD
      const shoppingList = await prisma.shoppingList.create({
        data: {
          planId: planId,
          items: categorizedItems,
          totalItems: categorizedItems.length,
          estimatedCost: this.estimateTotalCost(categorizedItems)
        }
      })

      return shoppingList
      
    } catch (error) {
      console.error('❌ Error generando lista de compra:', error)
      throw new Error('Error al generar lista de compra: ' + (error as Error).message)
    }
  }

  /**
   * Consolida ingredientes sumando cantidades
   */
  private consolidateIngredients(ingredients: any[]): any[] {
    const consolidated = new Map()
    
    for (const ingredient of ingredients) {
      const key = `${ingredient.name.toLowerCase()}_${ingredient.unit}`
      
      if (consolidated.has(key)) {
        consolidated.get(key).quantity += ingredient.quantity
      } else {
        consolidated.set(key, { ...ingredient })
      }
    }
    
    return Array.from(consolidated.values())
  }

  /**
   * Categoriza ingredientes por tipo
   */
  private categorizeIngredients(ingredients: any[]): any[] {
    return ingredients.map(ingredient => ({
      ...ingredient,
      category: this.determineCategory(ingredient.name)
    }))
  }

  /**
   * Determina la categoría de un ingrediente
   */
  private determineCategory(ingredientName: string): string {
    const name = ingredientName.toLowerCase()
    
    if (name.includes('pollo') || name.includes('ternera') || name.includes('pescado') || name.includes('huevo')) {
      return 'Proteínas'
    }
    if (name.includes('arroz') || name.includes('pasta') || name.includes('pan')) {
      return 'Carbohidratos'
    }
    if (name.includes('brócoli') || name.includes('espinacas') || name.includes('tomate')) {
      return 'Verduras'
    }
    if (name.includes('manzana') || name.includes('plátano')) {
      return 'Frutas'
    }
    if (name.includes('aceite') || name.includes('sal')) {
      return 'Condimentos'
    }
    
    return 'Otros'
  }

  /**
   * Estima el costo total de la lista de compra
   */
  private estimateTotalCost(categorizedItems: any[]): number {
    // Estimación simple basada en categorías
    const priceEstimates: Record<string, number> = {
      'Proteínas': 15,
      'Carbohidratos': 3,
      'Verduras': 2,
      'Frutas': 4,
      'Condimentos': 20,
      'Otros': 10
    }
    
    let totalCost = 0
    for (const item of categorizedItems) {
      const pricePerKg = priceEstimates[item.category] || 10
      const quantityInKg = this.convertToKg(item.quantity, item.unit)
      totalCost += quantityInKg * pricePerKg
    }
    
    return Math.round(totalCost * 100) / 100
  }

  /**
   * Convierte unidades a kilogramos para estimar precios
   */
  private convertToKg(quantity: number, unit: string): number {
    const unitLower = unit.toLowerCase()
    
    switch (unitLower) {
      case 'kg': return quantity
      case 'g': return quantity / 1000
      case 'l': return quantity
      case 'ml': return quantity / 1000
      case 'unidad': return 0.2
      case 'rebanadas': return 0.05
      default: return quantity * 0.1
    }
  }

  /**
   * Obtiene estadísticas del usuario
   */
  async getUserStats(userId: string): Promise<any> {
    try {
      const plans = await prisma.weeklyPlan.findMany({
        where: { userId },
        include: { meals: true }
      })

      const totalRecipes = plans.reduce((sum, plan) => sum + plan.meals.length, 0)
      const totalWeeks = plans.length
      const activeDays = plans.reduce((sum, plan) => sum + plan.meals.length, 0)

      return {
        totalRecipes,
        totalWeeks,
        activeDays
      }
    } catch (error) {
      console.error('❌ Error obteniendo estadísticas:', error)
      throw new Error('Error al obtener estadísticas: ' + (error as Error).message)
    }
  }

  /**
   * Verifica si el perfil está completo
   */
  private isProfileComplete(profile: Profile): boolean {
    return !!(
      profile.birthdate &&
      profile.sex &&
      profile.heightCm &&
      profile.weightKg &&
      profile.activityLevel &&
      profile.primaryGoal
    )
  }

  /**
   * Mapea el perfil a la estructura de request
   */
  private mapProfileToRequest(profile: Profile): PlanGenerationRequestV2 {
    // Convertir mealsPerDay a los tipos correctos
    const mealsPerDay = profile.mealsPerDay?.map(meal => {
      if (meal === 'breakfast' || meal === 'lunch' || meal === 'dinner') {
        return meal as 'breakfast' | 'lunch' | 'dinner'
      }
      return 'breakfast' // valor por defecto
    }) || ['breakfast', 'lunch', 'dinner']

    return {
      profile: {
        birthdate: profile.birthdate,
        sex: profile.sex as 'male' | 'female' | 'other' | 'na',
        heightCm: profile.heightCm,
        weightKg: profile.weightKg,
        targetWeightKg: profile.targetWeightKg,
        activityLevel: profile.activityLevel as 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active',
        primaryGoal: profile.primaryGoal as 'fat_loss' | 'maintenance' | 'muscle_gain' | 'health_energy' | 'medical_diet',
        medicalNotes: profile.medicalNotes,
        secondaryGoals: profile.secondaryGoals as ('digestion' | 'lower_sugar' | 'higher_fiber' | 'sport_performance')[],
        dietStyle: profile.dietStyle as 'omnivore' | 'vegetarian' | 'vegan' | 'pescetarian' | 'flexitarian' | 'keto' | 'mediterranean' | 'other',
        dietStyleOther: profile.dietStyleOther,
        allergies: profile.allergies as ('gluten' | 'lactose' | 'nuts' | 'soy' | 'egg' | 'fish_shellfish' | 'sesame' | 'none' | 'other')[],
        allergiesOther: profile.allergiesOther,
        exclusions: profile.exclusions,
        maxTimePerMeal: profile.maxTimePerMeal as '10' | '20' | '30' | '45',
        skillLevel: profile.skillLevel as 'beginner' | 'intermediate' | 'advanced',
        equipment: profile.equipment as ('microwave' | 'basic_stove' | 'oven' | 'robot' | 'airfryer')[],
        servingsDefault: profile.servingsDefault,
        batchCooking: profile.batchCooking,
        budgetLevel: profile.budgetLevel as 'low' | 'medium' | 'high',
        shoppingPlace: profile.shoppingPlace as ('supermarket' | 'bio' | 'online' | 'mixed')[],
        favoriteCuisines: profile.favoriteCuisines as ('mediterranean' | 'asian' | 'mexican' | 'indian' | 'american' | 'arabic' | 'international')[],
        favoriteDishes: profile.favoriteDishes,
        preferredFlavors: profile.preferredFlavors as ('sweet' | 'salty' | 'spicy' | 'acid')[],
        avoidFlavors: profile.avoidFlavors as ('spicy' | 'bitter' | 'very_sweet')[],
        mealsPerDay: mealsPerDay
      },
      weekStartDate: new Date(),
      mealsPerDay: mealsPerDay,
      locale: 'es-ES',
      timezone: 'Europe/Madrid'
    }
  }

  /**
   * Obtiene el inicio de la semana (lunes) para una fecha dada
   * Usa UTC para evitar problemas de zona horaria
   */
  private getWeekStart(date: Date): Date {
    const utcDate = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()))
    
    // Obtener el día de la semana (0 = domingo, 1 = lunes, ..., 6 = sábado)
    const dayOfWeek = utcDate.getUTCDay()
    
    // Calcular días hasta el lunes (1 = lunes)
    const daysUntilMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1
    
    // Crear la fecha del lunes
    const monday = new Date(utcDate)
    monday.setUTCDate(utcDate.getUTCDate() - daysUntilMonday)
    monday.setUTCHours(0, 0, 0, 0)
    
    console.log(`📅 getWeekStart:`, {
      inputDate: date.toISOString(),
      utcDate: utcDate.toISOString(),
      dayOfWeek,
      daysUntilMonday,
      monday: monday.toISOString()
    })
    
    return monday
  }

  /**
   * Obtiene el índice del día (0-6) a partir de la fecha
   */
  private getDayIndexFromDate(dateString: string): number {
    const date = new Date(dateString)
    const day = date.getDay()
    return day === 0 ? 6 : day - 1 // Convertir domingo (0) a 6, lunes (1) a 0
  }

  /**
   * Determina el tipo de comida basado en la posición en el día
   */
  private determineMealType(index: number): 'breakfast' | 'lunch' | 'dinner' {
    if (index === 0) return 'breakfast'
    if (index === 1) return 'lunch'
    return 'dinner'
  }
}

export const weeklyPlanService = WeeklyPlanService.getInstance() 