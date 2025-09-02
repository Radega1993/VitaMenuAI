/**
 * Utilidades para el servicio de IA
 */

import type { Profile } from '@/schemas/profile'
import type { MacroTargets } from '@/server/lib/macros'

/**
 * Utilidades para la construcción de prompts
 */
export class PromptBuilder {
  /**
   * Construye un prompt para la generación de planes nutricionales
   */
  static buildNutritionPlanPrompt(
    profile: Partial<Profile>,
    macros: MacroTargets,
    weekStart: string,
    mealsPerDay: string[],
    locale: string = 'es-ES',
    timezone: string = 'Europe/Madrid'
  ): string {
    return `Eres un nutricionista experto y chef profesional. Necesito que generes un plan nutricional semanal completo en formato JSON.

PERFIL DEL USUARIO:
- Objetivo calórico diario: ${macros.calories} kcal
- Proteínas: ${macros.protein}g, Carbohidratos: ${macros.carbs}g, Grasas: ${macros.fat}g
- Dieta: ${profile.dietStyle || 'omnivore'}
- Alergias: ${profile.allergies?.join(', ') || 'ninguna'}
- Exclusiones: ${profile.exclusions?.join(', ') || 'ninguna'}
- Tiempo máximo por comida: ${profile.maxTimePerMeal || '30'} minutos
- Nivel de habilidad: ${profile.skillLevel || 'intermediate'}
- Presupuesto: ${profile.budgetLevel || 'medium'}
- Comidas por día: ${mealsPerDay.join(', ')}
- Raciones por defecto: ${profile.servingsDefault || 2}

INSTRUCCIONES:
1. Genera un plan para 7 días empezando el ${weekStart}
2. Cada día debe incluir: ${mealsPerDay.join(', ')}
3. Las recetas deben ser realistas, saludables y variadas
4. Respeta las restricciones dietéticas y alergias
5. Considera el tiempo de preparación y nivel de habilidad
6. Incluye información nutricional detallada por ración
7. Usa ingredientes accesibles y de temporada
8. Incluye pasos claros y concisos

FORMATO DE SALIDA:
Debes responder ÚNICAMENTE con un JSON válido que siga exactamente este schema:

{
  "version": "1.0.0",
  "locale": "${locale}",
  "timezone": "${timezone}",
  "week_start_date": "${weekStart}",
  "servings_default": ${profile.servingsDefault || 2},
  "meals_per_day": ${JSON.stringify(mealsPerDay)},
  "constraints_summary": {
    "diet": "${profile.dietStyle || 'omnivore'}",
    "excluded_ingredients": ${JSON.stringify(profile.exclusions || [])},
    "allergens_avoided": ${JSON.stringify(profile.allergies || [])},
    "max_time_per_meal_min": ${parseInt(profile.maxTimePerMeal || '30')},
    "budget_level": "${profile.budgetLevel || 'medium'}"
  },
  "nutrition_target": {
    "kcal_per_day": ${macros.calories},
    "macros_g_per_day": {
      "protein": ${macros.protein},
      "carbs": ${macros.carbs},
      "fat": ${macros.fat}
    }
  },
  "days": [
    // 7 días con el formato especificado
  ]
}

IMPORTANTE:
- Responde SOLO con el JSON, sin texto adicional
- Asegúrate de que el JSON sea válido y parseable
- Las fechas deben estar en formato YYYY-MM-DD
- Los valores nutricionales deben ser números enteros
- Las cantidades de ingredientes deben ser realistas
- Los pasos deben ser claros y ejecutables`
  }

  /**
   * Construye un prompt para la regeneración de recetas
   */
  static buildRecipeRegenerationPrompt(
    mealType: string,
    profile: Partial<Profile>,
    constraints: any,
    locale: string = 'es-ES'
  ): string {
    return `Eres un chef experto. Necesito que regeneres una receta para ${mealType} en formato JSON.

PERFIL DEL USUARIO:
- Dieta: ${profile.dietStyle || 'omnivore'}
- Alergias: ${profile.allergies?.join(', ') || 'ninguna'}
- Exclusiones: ${profile.exclusions?.join(', ') || 'ninguna'}
- Tiempo máximo: ${profile.maxTimePerMeal || '30'} minutos
- Nivel de habilidad: ${profile.skillLevel || 'intermediate'}
- Presupuesto: ${profile.budgetLevel || 'medium'}

RESTRICCIONES ADICIONALES:
${constraints ? Object.entries(constraints).map(([key, value]) => `- ${key}: ${value}`).join('\n') : '- Ninguna'}

INSTRUCCIONES:
1. Genera una receta deliciosa y saludable para ${mealType}
2. Respeta todas las restricciones dietéticas
3. Considera el tiempo de preparación
4. Incluye información nutricional detallada
5. Usa ingredientes accesibles

FORMATO DE SALIDA:
Debes responder ÚNICAMENTE con un JSON válido que siga exactamente este schema:

{
  "title": "Nombre de la receta",
  "time_minutes": 25,
  "difficulty": "easy",
  "tags": ["tag1", "tag2"],
  "kcal_per_serv": 450,
  "macros_per_serv_g": {
    "protein": 25,
    "carbs": 45,
    "fat": 18
  },
  "servings": 2,
  "batch_cook": false,
  "ingredients": [
    {
      "name": "ingrediente",
      "qty": 100,
      "unit": "g",
      "note": "opcional",
      "allergen_tags": []
    }
  ],
  "steps": [
    "Paso 1",
    "Paso 2",
    "Paso 3"
  ],
  "notes": "Notas opcionales"
}

IMPORTANTE:
- Responde SOLO con el JSON, sin texto adicional
- Asegúrate de que el JSON sea válido y parseable
- Los valores nutricionales deben ser números enteros
- Las cantidades de ingredientes deben ser realistas
- Los pasos deben ser claros y ejecutables`
  }

  /**
   * Construye un prompt para la optimización de recetas
   */
  static buildRecipeOptimizationPrompt(
    originalRecipe: any,
    optimizationType: 'time' | 'budget' | 'skill' | 'ingredients',
    profile: Partial<Profile>
  ): string {
    const optimizationInstructions = {
      time: 'Optimiza la receta para reducir el tiempo de preparación',
      budget: 'Optimiza la receta para reducir el costo',
      skill: 'Simplifica la receta para el nivel de habilidad del usuario',
      ingredients: 'Optimiza la receta para usar ingredientes más accesibles'
    }

    return `Eres un chef experto. Necesito que optimices una receta existente en formato JSON.

RECETA ORIGINAL:
${JSON.stringify(originalRecipe, null, 2)}

TIPO DE OPTIMIZACIÓN:
${optimizationInstructions[optimizationType]}

PERFIL DEL USUARIO:
- Dieta: ${profile.dietStyle || 'omnivore'}
- Alergias: ${profile.allergies?.join(', ') || 'ninguna'}
- Exclusiones: ${profile.exclusions?.join(', ') || 'ninguna'}
- Tiempo máximo: ${profile.maxTimePerMeal || '30'} minutos
- Nivel de habilidad: ${profile.skillLevel || 'intermediate'}
- Presupuesto: ${profile.budgetLevel || 'medium'}

INSTRUCCIONES:
1. Mantén el sabor y valor nutricional de la receta original
2. Aplica la optimización solicitada
3. Respeta todas las restricciones dietéticas
4. Incluye información nutricional actualizada
5. Mantén la estructura del JSON original

FORMATO DE SALIDA:
Debes responder ÚNICAMENTE con un JSON válido que siga exactamente el mismo schema que la receta original, pero optimizada.

IMPORTANTE:
- Responde SOLO con el JSON, sin texto adicional
- Asegúrate de que el JSON sea válido y parseable
- Mantén la estructura y campos de la receta original
- Aplica solo la optimización solicitada`
  }
}

/**
 * Utilidades para el procesamiento de respuestas
 */
export class ResponseProcessor {
  /**
   * Limpia y parsea una respuesta de IA
   */
  static parseAIResponse(response: string): any {
    try {
      // Limpiar la respuesta de posibles caracteres extra
      const cleanedResponse = response.trim()
      
      // Buscar el JSON en la respuesta
      const jsonMatch = cleanedResponse.match(/\{[\s\S]*\}/)
      if (!jsonMatch) {
        throw new Error('No se encontró JSON válido en la respuesta')
      }

      const jsonString = jsonMatch[0]
      return JSON.parse(jsonString)
    } catch (error) {
      console.error('Error parseando respuesta de IA:', error)
      console.error('Respuesta recibida:', response)
      throw new Error('Error parseando respuesta de IA: ' + (error as Error).message)
    }
  }

  /**
   * Valida que una respuesta de IA sea coherente
   */
  static validateResponseCoherence(response: any, expectedSchema: string): boolean {
    try {
      // Validaciones básicas de coherencia
      if (!response || typeof response !== 'object') {
        return false
      }

      // Validar que tenga los campos mínimos requeridos
      const requiredFields = ['version', 'locale', 'timezone']
      for (const field of requiredFields) {
        if (!response[field]) {
          return false
        }
      }

      return true
    } catch (error) {
      console.error('Error validando coherencia de respuesta:', error)
      return false
    }
  }

  /**
   * Extrae información útil de una respuesta de IA
   */
  static extractResponseMetadata(response: any): {
    version: string
    locale: string
    timezone: string
    generatedAt: Date
    responseSize: number
  } {
    return {
      version: response.version || '1.0.0',
      locale: response.locale || 'es-ES',
      timezone: response.timezone || 'Europe/Madrid',
      generatedAt: new Date(),
      responseSize: JSON.stringify(response).length
    }
  }
}

/**
 * Utilidades para el manejo de errores
 */
export class AIErrorHandler {
  /**
   * Maneja errores comunes de la API de IA
   */
  static handleAPIError(error: any): Error {
    if (error.status === 401) {
      return new Error('API key inválida o expirada')
    } else if (error.status === 429) {
      return new Error('Límite de rate limit alcanzado')
    } else if (error.status === 500) {
      return new Error('Error interno del servidor de IA')
    } else if (error.status === 503) {
      return new Error('Servicio de IA temporalmente no disponible')
    } else {
      return new Error(`Error en la API de IA: ${error.message || 'Error desconocido'}`)
    }
  }

  /**
   * Maneja errores de validación de respuestas
   */
  static handleValidationError(error: any, response: any): Error {
    console.error('Error de validación:', error)
    console.error('Respuesta que falló validación:', response)
    
    return new Error(`Error de validación: ${error.message}`)
  }

  /**
   * Maneja errores de timeout
   */
  static handleTimeoutError(timeout: number): Error {
    return new Error(`Timeout de ${timeout}ms alcanzado en la llamada a la API de IA`)
  }
}

/**
 * Utilidades para el logging y monitoreo
 */
export class AILogger {
  /**
   * Log de inicio de generación
   */
  static logGenerationStart(service: string, requestId: string, profile: any): void {
    console.log(`[${service}] Iniciando generación`, {
      requestId,
      timestamp: new Date().toISOString(),
      profile: {
        dietStyle: profile.dietStyle,
        allergies: profile.allergies?.length || 0,
        exclusions: profile.exclusions?.length || 0,
        skillLevel: profile.skillLevel,
        budgetLevel: profile.budgetLevel
      }
    })
  }

  /**
   * Log de éxito en generación
   */
  static logGenerationSuccess(service: string, requestId: string, duration: number): void {
    console.log(`[${service}] Generación exitosa`, {
      requestId,
      duration: `${duration}ms`,
      timestamp: new Date().toISOString()
    })
  }

  /**
   * Log de error en generación
   */
  static logGenerationError(service: string, requestId: string, error: Error, duration: number): void {
    console.error(`[${service}] Error en generación`, {
      requestId,
      error: error.message,
      duration: `${duration}ms`,
      timestamp: new Date().toISOString(),
      stack: error.stack
    })
  }

  /**
   * Log de métricas de uso
   */
  static logUsageMetrics(service: string, metrics: {
    tokensUsed: number
    responseTime: number
    success: boolean
    errorType?: string
  }): void {
    console.log(`[${service}] Métricas de uso`, {
      ...metrics,
      timestamp: new Date().toISOString()
    })
  }
} 