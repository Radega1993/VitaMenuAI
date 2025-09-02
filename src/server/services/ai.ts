import type { PlanGenerationRequest, PlanGenerationRequestV2, Recipe, RecipeRegenerationRequest, WeeklyPlan, WeeklyPlanV2 } from '@/schemas/plan'
import { recipeSchema } from '@/schemas/plan'
import type { Profile } from '@/schemas/profile'
import { adjustMacrosForDiet, calculateMacros, type MacroTargets } from '@/server/lib/macros'
import { AgentOrchestrator } from './agents'

// Configuración de DeepSeek
const DEEPSEEK_API_URL = 'https://api.deepseek.com/v1/chat/completions'
const DEEPSEEK_MODEL = 'deepseek-chat'

interface DeepSeekMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

interface DeepSeekResponse {
  choices: Array<{
    message: {
      content: string
    }
  }>
}

export class AIService {
    private static instance: AIService
  private apiKey: string
  private agentOrchestrator: AgentOrchestrator

  private constructor() {
    this.apiKey = process.env.DEEPSEEK_API_KEY || ''
    this.agentOrchestrator = AgentOrchestrator.getInstance()
    
    if (!this.apiKey) {
      console.warn('DEEPSEEK_API_KEY no está configurada. El servicio de IA funcionará en modo mock.')
    }
  }

    static getInstance(): AIService {
        if (!AIService.instance) {
            AIService.instance = new AIService()
        }
        return AIService.instance
    }

  // ===== MÉTODOS PRINCIPALES =====

  /**
   * Genera un plan semanal usando el nuevo sistema de agentes
   */
  async generateWeeklyPlanV2(request: PlanGenerationRequestV2): Promise<WeeklyPlanV2> {
    console.log('Generando plan semanal V2 usando sistema de agentes para:', request.profile)

    try {
      // Usar el orquestador de agentes para generar el plan completo
      const plan = await this.agentOrchestrator.generateCompletePlan(request)
      
      console.log('✅ Plan generado exitosamente usando sistema de agentes')
      return plan
      
    } catch (error) {
      console.error('Error generando plan semanal V2:', error)
      throw new Error('Error al generar plan semanal: ' + (error as Error).message)
    }
  }

  /**
   * Genera un plan semanal usando el formato original (mantiene compatibilidad)
   */
    async generateWeeklyPlan(request: PlanGenerationRequest): Promise<WeeklyPlan> {
    console.log('Generando plan semanal para:', request.profile)

    try {
      // Calcular macros basados en el perfil del usuario
        const macros = this.calculateUserMacros(request.profile)

      // Generar comidas para cada día y tipo de comida
        const meals = []

        for (let dayIndex = 0; dayIndex < 7; dayIndex++) {
            for (const mealType of request.mealsPerDay) {
          const recipe = await this.generateMeal(dayIndex, mealType, request.profile, macros)
          const meal = {
            dayIndex,
            mealType: mealType as 'breakfast' | 'lunch' | 'dinner',
            recipe,
            servings: request.profile.servingsDefault || 1
          }
                meals.push(meal)
            }
        }

      // Calcular totales
      const totals = this.calculatePlanTotals(meals.map(m => m.recipe))

        const plan: WeeklyPlan = {
            weekStartDate: request.weekStartDate,
            meals,
            ...totals
        }

      return plan
    } catch (error) {
      console.error('Error generando plan semanal:', error)
      throw new Error('Error al generar plan semanal: ' + (error as Error).message)
    }
  }

  /**
   * Genera una comida individual
   */
  async generateMeal(dayIndex: number, mealType: string, profile: Partial<Profile>, macros: MacroTargets): Promise<Recipe> {
    console.log(`Generando comida para día ${dayIndex}, tipo ${mealType}`)

    try {
      const prompt = this.buildMealPrompt(dayIndex, mealType, profile, macros)
      const response = await this.callDeepSeek(prompt)
      const mealData = this.parseDeepSeekResponse(response)

      const validation = recipeSchema.safeParse(mealData)
      if (!validation.success) {
        console.error('Validación de comida falló:', validation.error)
        throw new Error('Error al generar comida válida')
      }

      return validation.data
    } catch (error) {
      console.error('Error generando comida:', error)
      throw new Error('Error al generar comida: ' + (error as Error).message)
    }
  }

  /**
   * Regenera una receta específica
   */
  async regenerateRecipe(request: RecipeRegenerationRequest): Promise<Recipe> {
    console.log('Regenerando receta para:', request.mealType, 'día', request.dayIndex)

    try {
      const prompt = this.buildRecipeRegenerationPrompt(request)
      const response = await this.callDeepSeek(prompt)
      const recipeData = this.parseDeepSeekResponse(response)

      const validation = recipeSchema.safeParse(recipeData)
        if (!validation.success) {
        console.error('Validación de receta regenerada falló:', validation.error)
        throw new Error('Error al regenerar receta válida')
        }

        return validation.data
    } catch (error) {
      console.error('Error regenerando receta:', error)
      throw new Error('Error al regenerar receta: ' + (error as Error).message)
    }
  }

  // ===== MÉTODOS PRIVADOS =====

  /**
   * Construye el prompt para generar una comida
   */
  private buildMealPrompt(dayIndex: number, mealType: string, profile: Partial<Profile>, macros: MacroTargets): string {
    const dayNames = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo']
    const mealNames = {
      breakfast: 'Desayuno',
      lunch: 'Almuerzo',
      dinner: 'Cena'
    }

    return `Genera una receta para ${mealNames[mealType as keyof typeof mealNames]} del ${dayNames[dayIndex]} en formato JSON.

Perfil del usuario:
- Objetivo: ${profile.primaryGoal || 'No especificado'}
- Estilo de dieta: ${profile.dietStyle || 'No especificado'}
- Alergias: ${profile.allergies?.join(', ') || 'Ninguna'}
- Exclusiones: ${profile.exclusions?.join(', ') || 'Ninguna'}
- Tiempo máximo: ${profile.maxTimePerMeal || 'No especificado'} minutos
- Nivel de habilidad: ${profile.skillLevel || 'No especificado'}
- Presupuesto: ${profile.budgetLevel || 'No especificado'}

Objetivo nutricional por comida:
- Calorías: ${Math.round(macros.calories / 3)}
- Proteína: ${Math.round(macros.protein / 3)}g
- Carbohidratos: ${Math.round(macros.carbs / 3)}g
- Grasa: ${Math.round(macros.fat / 3)}g

Responde SOLO con JSON válido en este formato:
{
  "dayIndex": ${dayIndex},
  "mealType": "${mealType}",
  "name": "Nombre de la receta",
  "prepTimeMinutes": 20,
  "difficulty": "easy",
  "tags": ["tag1", "tag2"],
  "kcalPerServ": 400,
  "macrosPerServ": {
    "protein": 25,
    "carbs": 45,
    "fat": 15
  },
  "batchCook": false,
  "ingredients": [
    {"name": "Ingrediente", "quantity": 100, "unit": "g"}
  ],
  "steps": [
    "Paso 1 de la receta",
    "Paso 2 de la receta"
  ],
  "notes": "Notas adicionales"
}`
  }

  /**
   * Construye el prompt para regenerar una receta
   */
  private buildRecipeRegenerationPrompt(request: RecipeRegenerationRequest): string {
    return `Regenera una receta para ${request.mealType} del día ${request.dayIndex} en formato JSON.

Requisitos:
- Tipo de comida: ${request.mealType}
- Día: ${request.dayIndex}
- Restricciones: ${request.constraints ? JSON.stringify(request.constraints) : 'Ninguna'}

Responde SOLO con JSON válido en este formato:
{
  "name": "Nueva receta saludable",
  "prepTimeMinutes": 20,
  "cookTimeMinutes": 15,
  "totalTimeMinutes": 35,
  "difficulty": "intermediate",
  "servings": ${request.servings},
  "calories": 400,
  "protein": 25,
  "carbs": 45,
  "fat": 15,
  "fiber": 8,
  "ingredients": [
    {"name": "Ingrediente", "quantity": 100, "unit": "g", "category": "Categoría"}
  ],
  "instructions": [
    {"step": 1, "description": "Paso 1 de la receta"},
    {"step": 2, "description": "Paso 2 de la receta"}
  ],
  "tags": ["saludable", "rápido"],
  "equipment": ["basic_stove"]
}`
  }

  /**
   * Llama a la API de DeepSeek
   */
  private async callDeepSeek(prompt: string): Promise<string> {
    if (!this.apiKey) {
      throw new Error('API key de DeepSeek no configurada')
    }

    const messages: DeepSeekMessage[] = [
      {
        role: 'system',
        content: 'Eres un asistente experto en nutrición y cocina. Responde siempre en formato JSON válido.'
      },
      {
        role: 'user',
        content: prompt
      }
    ]

    try {
      const response = await fetch(DEEPSEEK_API_URL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: DEEPSEEK_MODEL,
          messages,
          temperature: 0.7,
          max_tokens: 8000,
          stream: false
        })
      })

      if (!response.ok) {
        throw new Error(`Error en API de DeepSeek: ${response.status} ${response.statusText}`)
      }

      const data: DeepSeekResponse = await response.json()
      return data.choices[0]?.message?.content || ''
    } catch (error) {
      console.error('Error llamando a DeepSeek:', error)
      throw new Error('Error en la comunicación con DeepSeek: ' + (error as Error).message)
    }
  }

  /**
   * Parsea la respuesta de DeepSeek
   */
  private parseDeepSeekResponse(response: string): any {
    try {
      console.log('🔍 Respuesta completa de DeepSeek recibida:', response)
      
      // Limpiar la respuesta de posibles caracteres extra y buscar JSON
      const cleanedResponse = response.trim()
      
      // Buscar el JSON en la respuesta usando múltiples estrategias
      let jsonString = ''
      
      // Estrategia 1: Buscar JSON completo
      const jsonMatch = cleanedResponse.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        jsonString = jsonMatch[0]
        console.log('✅ JSON encontrado con regex:', jsonString.substring(0, 100) + '...')
      } else {
        // Estrategia 2: Buscar desde el primer { hasta el último }
        const firstBrace = cleanedResponse.indexOf('{')
        const lastBrace = cleanedResponse.lastIndexOf('}')
        
        if (firstBrace !== -1 && lastBrace !== -1 && firstBrace < lastBrace) {
          jsonString = cleanedResponse.substring(firstBrace, lastBrace + 1)
          console.log('✅ JSON extraído manualmente:', jsonString.substring(0, 100) + '...')
        } else {
          throw new Error('No se encontró JSON válido en la respuesta')
        }
      }

      // Validar que el JSON sea válido antes de parsearlo
      if (!jsonString || jsonString.length < 10) {
        throw new Error('JSON extraído es muy corto o inválido')
      }

      console.log('🔍 Intentando parsear JSON de', jsonString.length, 'caracteres')
      
      const parsed = JSON.parse(jsonString)
      console.log('✅ JSON parseado exitosamente')
      return parsed
      
    } catch (error) {
      console.error('❌ Error parseando respuesta de DeepSeek:', error)
      console.error('Respuesta recibida:', response)
      throw new Error('Error parseando respuesta de DeepSeek: ' + (error as Error).message)
    }
  }

  /**
   * Calcula macros del usuario basados en su perfil
   */
    private calculateUserMacros(profile: Partial<Profile>): MacroTargets {
        if (!profile.birthdate || !profile.sex || !profile.heightCm || !profile.weightKg || !profile.activityLevel || !profile.primaryGoal) {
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

        return macros
    }

  /**
   * Calcula los totales del plan
   */
  private calculatePlanTotals(meals: Recipe[]): any {
    const totals = {
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0
    }

    for (const meal of meals) {
      totals.calories += meal.calories || 0
      totals.protein += meal.protein || 0
      totals.carbs += meal.carbs || 0
      totals.fat += meal.fat || 0
    }

    return totals
    }
}

export const aiService = AIService.getInstance()
