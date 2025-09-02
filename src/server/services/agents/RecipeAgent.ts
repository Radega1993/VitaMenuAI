import type { PlanGenerationRequestV2 } from '@/schemas/plan'
import type { Profile } from '@/schemas/profile'

interface RecipeRequest {
  mealType: string
  date: string
  profile: Partial<Profile>
  nutritionTarget: {
    kcal: number
    protein: number
    carbs: number
    fat: number
  }
  constraints: {
    diet: string
    excluded_ingredients: string[]
    allergens_avoided: string[]
    max_time_per_meal_min: number
    budget_level: string
  }
}

interface Recipe {
  type: string
  name: string
  prep_time_min: number
  ingredients: Array<{
    name: string
    quantity: number
    unit: string
  }>
  steps: string[]
  nutrition: {
    kcal: number
    protein: number
    carbs: number
    fat: number
  }
}

export class RecipeAgent {
  private static instance: RecipeAgent
  private apiKey: string

  private constructor() {
    this.apiKey = process.env.DEEPSEEK_API_KEY || ''
  }

  static getInstance(): RecipeAgent {
    if (!RecipeAgent.instance) {
      RecipeAgent.instance = new RecipeAgent()
    }
    return RecipeAgent.instance
  }

  /**
   * Genera una receta individual para una comida específica
   */
  async generateRecipe(request: RecipeRequest): Promise<Recipe> {
    console.log(`🍳 Agente Recetas: Generando receta para ${request.mealType} del ${request.date}`)
    
    try {
      // Intentar generar con IA real primero
      if (this.apiKey) {
        try {
          const recipe = await this.generateRecipeWithAI(request)
          console.log(`✅ Agente Recetas: Receta "${recipe.name}" generada exitosamente con IA`)
          return recipe
        } catch (aiError) {
          console.warn(`⚠️ Fallback a receta mock por error de IA:`, aiError)
          return this.generateFallbackRecipe(request)
        }
      } else {
        console.log('ℹ️ No hay API key, usando receta mock')
        return this.generateFallbackRecipe(request)
      }
      
    } catch (error) {
      console.error('❌ Agente Recetas: Error generando receta:', error)
      // Fallback a receta por defecto
      return this.generateFallbackRecipe(request)
    }
  }

  /**
   * Genera múltiples recetas en una sola llamada a la IA (optimizado)
   */
  async generateMultipleRecipes(planStructure: any, request: PlanGenerationRequestV2): Promise<Recipe[]> {
    console.log(`🚀 Generando ${planStructure.days.length * request.mealsPerDay.length} recetas en una sola operación...`)
    
    try {
      if (this.apiKey) {
        try {
          const recipes = await this.generateMultipleRecipesWithAI(planStructure, request)
          console.log(`✅ Generadas ${recipes.length} recetas exitosamente con IA`)
          return recipes
        } catch (aiError) {
          console.warn(`⚠️ Fallback a recetas mock por error de IA:`, aiError)
          return this.generateFallbackRecipesForBatch(planStructure, request, 0, planStructure.days.length * request.mealsPerDay.length)
        }
      } else {
        console.log('ℹ️ No hay API key, usando recetas mock')
        return this.generateFallbackRecipesForBatch(planStructure, request, 0, planStructure.days.length * request.mealsPerDay.length)
      }
    } catch (error) {
      console.error('❌ Error generando múltiples recetas:', error)
      return this.generateFallbackRecipesForBatch(planStructure, request, 0, planStructure.days.length * request.mealsPerDay.length)
    }
  }

  /**
   * Genera receta usando IA real (DeepSeek)
   */
  private async generateRecipeWithAI(request: RecipeRequest): Promise<Recipe> {
    const prompt = this.buildRecipePrompt(request)
    
    try {
      const response = await this.callDeepSeek(prompt)
      const recipeData = this.parseDeepSeekResponse(response)
      
      // Validar y mapear la respuesta de IA a nuestro formato
      const recipe = this.mapAIResponseToRecipe(recipeData, request)
      
      return recipe
    } catch (error) {
      console.error('❌ Error en generación con IA:', error)
      throw error
    }
  }

  /**
   * Llama a la API de DeepSeek con reintentos y mejor manejo de errores
   */
  private async callDeepSeek(prompt: string, retries = 2): Promise<string> {
    const DEEPSEEK_API_URL = 'https://api.deepseek.com/v1/chat/completions'
    const DEEPSEEK_MODEL = 'deepseek-chat'

    const messages = [
      {
        role: 'system' as const,
        content: 'Eres un chef experto en nutrición y cocina saludable. Genera recetas deliciosas, nutritivas y fáciles de seguir. Responde SOLO con JSON válido.'
      },
      {
        role: 'user' as const,
        content: prompt
      }
    ]

    for (let attempt = 1; attempt <= retries + 1; attempt++) {
      try {
        console.log(`🔄 Intento ${attempt} de ${retries + 1} para DeepSeek...`)
        
        const controller = new AbortController()
        const timeoutId = setTimeout(() => controller.abort(), 30000) // 30 segundos timeout
        
        const response = await fetch(DEEPSEEK_API_URL, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: DEEPSEEK_MODEL,
            messages,
            temperature: 0.8,
            max_tokens: 4000,
            stream: false
          }),
          signal: controller.signal
        })

        clearTimeout(timeoutId)

        if (!response.ok) {
          throw new Error(`Error en API de DeepSeek: ${response.status} ${response.statusText}`)
        }

        const data = await response.json()
        const content = data.choices[0]?.message?.content || ''
        
        if (!content) {
          throw new Error('Respuesta vacía de DeepSeek')
        }
        
        console.log(`✅ Llamada a DeepSeek exitosa en intento ${attempt}`)
        return content
        
      } catch (error) {
        const isLastAttempt = attempt === retries + 1
        const isAbortError = error instanceof Error && error.name === 'AbortError'
        
        if (isAbortError) {
          console.warn(`⏰ Timeout en intento ${attempt} (30s)`)
        } else {
          console.warn(`❌ Error en intento ${attempt}:`, error)
        }
        
        if (isLastAttempt) {
          throw new Error(`Falló después de ${retries + 1} intentos: ${(error as Error).message}`)
        }
        
        // Esperar antes del siguiente intento (backoff exponencial)
        const waitTime = Math.min(1000 * Math.pow(2, attempt - 1), 5000)
        console.log(`⏳ Esperando ${waitTime}ms antes del siguiente intento...`)
        await new Promise(resolve => setTimeout(resolve, waitTime))
      }
    }
    
    throw new Error('Error inesperado en callDeepSeek')
  }

  /**
   * Parsea la respuesta de DeepSeek
   */
  private parseDeepSeekResponse(response: string): any {
    try {
      console.log('🔍 Respuesta de DeepSeek recibida:', response.substring(0, 200) + '...')
      
      // Limpiar la respuesta y buscar JSON
      const cleanedResponse = response.trim()
      
      // Buscar JSON usando regex
      const jsonMatch = cleanedResponse.match(/\{[\s\S]*\}/)
      if (!jsonMatch) {
        throw new Error('No se encontró JSON válido en la respuesta')
      }

      const jsonString = jsonMatch[0]
      const parsed = JSON.parse(jsonString)
      
      console.log('✅ JSON parseado exitosamente')
      return parsed
      
    } catch (error) {
      console.error('❌ Error parseando respuesta de DeepSeek:', error)
      throw new Error('Error parseando respuesta de IA: ' + (error as Error).message)
    }
  }

  /**
   * Mapea la respuesta de IA a nuestro formato de receta
   */
  private mapAIResponseToRecipe(aiData: any, request: RecipeRequest): Recipe {
    // Mapear campos de la respuesta de IA a nuestro formato
    const recipe: Recipe = {
      type: request.mealType,
      name: aiData.name || aiData.title || `Receta de ${request.mealType}`,
      prep_time_min: aiData.prep_time_min || aiData.prep_time || aiData.cook_time || 30,
      ingredients: this.mapIngredients(aiData.ingredients || []),
      steps: this.mapSteps(aiData.steps || aiData.instructions || []),
      nutrition: {
        kcal: aiData.nutrition?.kcal || aiData.calories || request.nutritionTarget.kcal,
        protein: aiData.nutrition?.protein || aiData.protein || request.nutritionTarget.protein,
        carbs: aiData.nutrition?.carbs || aiData.carbohydrates || request.nutritionTarget.carbs,
        fat: aiData.nutrition?.fat || aiData.fat || request.nutritionTarget.fat
      }
    }

    return recipe
  }

  /**
   * Mapea ingredientes de la respuesta de IA
   */
  private mapIngredients(aiIngredients: any[]): Array<{name: string, quantity: number, unit: string}> {
    if (!Array.isArray(aiIngredients)) return []
    
    return aiIngredients.map(ing => ({
      name: ing.name || ing.ingredient || 'Ingrediente',
      quantity: ing.quantity || ing.amount || 100,
      unit: ing.unit || 'g'
    }))
  }

  /**
   * Mapea pasos de la respuesta de IA
   */
  private mapSteps(aiSteps: any[]): string[] {
    if (!Array.isArray(aiSteps)) return ['Preparar según preferencias']
    
    return aiSteps.map((step, index) => {
      if (typeof step === 'string') return step
      if (step.description) return step.description
      if (step.step) return step.step
      return `Paso ${index + 1}`
    })
  }

  /**
   * Construye el prompt para generar la receta
   */
  private buildRecipePrompt(request: RecipeRequest): string {
    const mealTypeNames = {
      breakfast: 'Desayuno',
      lunch: 'Almuerzo', 
      dinner: 'Cena'
    }

    const mealTypeName = mealTypeNames[request.mealType as keyof typeof mealTypeNames] || request.mealType

    // Construir prompt altamente personalizado usando TODOS los datos del perfil
    const profile = request.profile
    const constraints = request.constraints

    // Información demográfica y física
    const age = profile.birthdate ? this.calculateAge(profile.birthdate) : 'No especificado'
    const bmi = profile.heightCm && profile.weightKg ? this.calculateBMI(profile.heightCm, profile.weightKg) : 'No calculado'
    
    // Objetivos y contexto
    const goalContext = this.getGoalContext(profile.primaryGoal as any)
    const activityContext = this.getActivityContext(profile.activityLevel as any)
    
    // Preferencias culinarias
    const cuisinePreferences = profile.favoriteCuisines?.join(', ') || 'Internacional'
    const flavorPreferences = profile.preferredFlavors?.join(', ') || 'Equilibrado'
    const avoidFlavors = profile.avoidFlavors?.join(', ') || 'Ninguno'
    
    // Equipamiento disponible
    const availableEquipment = profile.equipment?.join(', ') || 'Básico'
    
    // Restricciones específicas
    const allergyContext = this.getAllergyContext(profile.allergies as any)
    const exclusionContext = this.getExclusionContext(profile.exclusions as any)

    return `Genera una receta EXCLUSIVAMENTE PERSONALIZADA para ${mealTypeName} en formato JSON.

🎯 PERFIL COMPLETO DEL USUARIO:
- Edad: ${age} años
- Sexo: ${profile.sex || 'No especificado'}
- Altura: ${profile.heightCm || 'No especificado'} cm
- Peso actual: ${profile.weightKg || 'No especificado'} kg
- Peso objetivo: ${profile.targetWeightKg || 'Mantener actual'} kg
- BMI: ${bmi}
- Nivel de actividad: ${profile.activityLevel || 'No especificado'} (${activityContext})

🎯 OBJETIVOS PRINCIPALES:
- Meta principal: ${profile.primaryGoal || 'No especificado'} (${goalContext})
- Metas secundarias: ${profile.secondaryGoals?.join(', ') || 'Ninguna'}
- Notas médicas: ${profile.medicalNotes || 'Ninguna'}

🍽️ PREFERENCIAS DIETÉTICAS:
- Estilo de dieta: ${profile.dietStyle || 'No especificado'}
- Variante específica: ${profile.dietStyleOther || 'N/A'}
- Cocinas favoritas: ${cuisinePreferences}
- Sabores preferidos: ${flavorPreferences}
- Sabores a evitar: ${avoidFlavors}
- Platos favoritos: ${profile.favoriteDishes?.join(', ') || 'Ninguno específico'}

⚠️ RESTRICCIONES Y ALERGIAS:
- Alergias: ${profile.allergies?.join(', ') || 'Ninguna'} (${allergyContext})
- Otras alergias: ${profile.allergiesOther || 'Ninguna'}
- Ingredientes excluidos: ${profile.exclusions?.join(', ') || 'Ninguno'} (${exclusionContext})

⏱️ PREFERENCIAS DE PREPARACIÓN:
- Tiempo máximo: ${profile.maxTimePerMeal || 'No especificado'} minutos
- Nivel de habilidad: ${profile.skillLevel || 'No especificado'}
- Equipamiento disponible: ${availableEquipment}
- Porciones por defecto: ${profile.servingsDefault || 1}
- Cocina en lote: ${profile.batchCooking ? 'Sí' : 'No'}

💰 FACTORES ECONÓMICOS:
- Nivel de presupuesto: ${profile.budgetLevel || 'No especificado'}
- Lugares de compra: ${profile.shoppingPlace?.join(', ') || 'No especificado'}

📅 CONTEXTO ESPECÍFICO:
- Tipo de comida: ${mealTypeName} (${request.mealType})
- Fecha: ${request.date}
- Zona horaria: ${profile.timezone || 'No especificado'}

📊 OBJETIVOS NUTRICIONALES ESPECÍFICOS:
- Calorías objetivo: ${request.nutritionTarget.kcal} kcal
- Proteína: ${request.nutritionTarget.protein}g
- Carbohidratos: ${request.nutritionTarget.carbs}g
- Grasa: ${request.nutritionTarget.fat}g

🎨 REQUISITOS CREATIVOS:
- La receta debe ser ÚNICA y específica para este usuario
- Usar ingredientes que respeten TODAS las restricciones
- Adaptar a las preferencias de sabor y cocina
- Considerar el equipamiento disponible
- Optimizar para el objetivo de ${profile.primaryGoal || 'salud'}
- Tiempo realista para nivel ${profile.skillLevel || 'intermedio'}
- Presupuesto apropiado para nivel ${profile.budgetLevel || 'medio'}

Responde SOLO con JSON válido en este formato:
{
  "name": "Nombre creativo y atractivo de la receta (específico para el usuario)",
  "prep_time_min": 25,
  "ingredients": [
    {"name": "Ingrediente específico y fresco", "quantity": 150, "unit": "g"},
    {"name": "Otro ingrediente de calidad", "quantity": 2, "unit": "unidades"}
  ],
  "steps": [
    "Paso 1: Descripción clara y específica para nivel ${profile.skillLevel || 'intermedio'}",
    "Paso 2: Descripción clara y específica usando ${availableEquipment}"
  ],
  "nutrition": {
    "kcal": ${request.nutritionTarget.kcal},
    "protein": ${request.nutritionTarget.protein},
    "carbs": ${request.nutritionTarget.carbs},
    "fat": ${request.nutritionTarget.fat}
  },
  "personalization_notes": "Notas sobre por qué esta receta es perfecta para este usuario específico"
}`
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
   * Calcula el BMI del usuario
   */
  private calculateBMI(heightCm: number, weightKg: number): string {
    const heightM = heightCm / 100
    const bmi = weightKg / (heightM * heightM)
    
    if (bmi < 18.5) return `${bmi.toFixed(1)} (Bajo peso)`
    if (bmi < 25) return `${bmi.toFixed(1)} (Peso normal)`
    if (bmi < 30) return `${bmi.toFixed(1)} (Sobrepeso)`
    return `${bmi.toFixed(1)} (Obesidad)`
  }

  /**
   * Obtiene contexto del objetivo principal
   */
  private getGoalContext(goal: string | null): string {
    const goalContexts: Record<string, string> = {
      'fat_loss': 'Pérdida de grasa - receta baja en calorías y alta en proteína',
      'maintenance': 'Mantenimiento de peso - receta equilibrada',
      'muscle_gain': 'Ganancia muscular - receta alta en proteína',
      'health_energy': 'Salud y energía - receta nutritiva y energética',
      'medical_diet': 'Dieta médica - receta específica para condiciones de salud'
    }
    return goalContexts[goal || ''] || 'Objetivo general de salud'
  }

  /**
   * Obtiene contexto del nivel de actividad
   */
  private getActivityContext(activity: string | null): string {
    const activityContexts: Record<string, string> = {
      'sedentary': 'Sedentario - receta moderada en calorías',
      'light': 'Actividad ligera - receta equilibrada',
      'moderate': 'Actividad moderada - receta energética',
      'active': 'Activo - receta alta en energía',
      'very_active': 'Muy activo - receta muy energética'
    }
    return activityContexts[activity || ''] || 'Nivel de actividad moderado'
  }

  /**
   * Obtiene contexto de las alergias
   */
  private getAllergyContext(allergies: string[] | null): string {
    if (!allergies || allergies.length === 0) return 'Sin restricciones'
    
    const allergyContexts: Record<string, string> = {
      'gluten': 'Evitar trigo, cebada, centeno',
      'lactose': 'Evitar productos lácteos',
      'nuts': 'Evitar frutos secos',
      'soy': 'Evitar soja y derivados',
      'egg': 'Evitar huevos',
      'fish_shellfish': 'Evitar pescado y mariscos',
      'sesame': 'Evitar sésamo',
      'none': 'Sin alergias'
    }
    
    return allergies.map(allergy => allergyContexts[allergy] || allergy).join(', ')
  }

  /**
   * Obtiene contexto de las exclusiones
   */
  private getExclusionContext(exclusions: string[] | null): string {
    if (!exclusions || exclusions.length === 0) return 'Sin exclusiones'
    
    return `Evitar: ${exclusions.join(', ')}`
  }

  /**
   * Genera una receta mock como fallback
   */
  private generateFallbackRecipe(request: RecipeRequest): Recipe {
    // Usar el método mejorado de recetas mock
    return this.generateMockRecipe(request)
  }

  /**
   * Genera receta mock para desarrollo (mantiene compatibilidad)
   */
  private generateMockRecipe(request: RecipeRequest): Recipe {
    const mealNames = {
      breakfast: [
        'Tostadas de aguacate con huevo', 
        'Avena con frutos secos y miel', 
        'Yogur de soja con granola y frutas',
        'Smoothie de plátano y fresas',
        'Tortilla de espinacas con queso',
        'Pan integral con mantequilla de almendras',
        'Bowl de acai con granola'
      ],
      lunch: [
        'Ensalada de quinoa con pollo', 
        'Lentejas estofadas con verduras', 
        'Arroz integral con ternera y brócoli',
        'Ensalada de garbanzos con atún',
        'Pasta integral con pesto y tomates',
        'Sopa de verduras con pollo',
        'Ensalada de lentejas con aguacate'
      ],
      dinner: [
        'Salmón al horno con brócoli', 
        'Tortilla de espinacas con queso', 
        'Crema de calabacín con pollo',
        'Pescado a la plancha con ensalada',
        'Ternera estofada con patatas',
        'Ensalada de garbanzos con verduras',
        'Sopa de pescado con verduras'
      ]
    }

    // Usar la fecha para generar variedad en las recetas
    const dateHash = this.hashDate(request.date)
    const mealTypeRecipes = mealNames[request.mealType as keyof typeof mealNames] || ['Comida saludable']
    const recipeIndex = dateHash % mealTypeRecipes.length
    
    const name = mealTypeRecipes[recipeIndex]
    
    // Variar los ingredientes basándose en la fecha
    const baseIngredients = this.getBaseIngredients(request.mealType, request.date)
    
    // Generar valores nutricionales variados y realistas
    const nutritionVariation = this.generateNutritionVariation(request.mealType, dateHash)
    
    return {
      type: request.mealType,
      name,
      prep_time_min: Math.min(request.constraints.max_time_per_meal_min, 30),
      ingredients: baseIngredients,
      steps: [
        'Preparar y cortar todos los ingredientes',
        'Calentar aceite en sartén',
        'Cocinar los ingredientes principales',
        'Añadir verduras y especias',
        'Cocinar hasta que esté listo',
        'Servir caliente'
      ],
      nutrition: nutritionVariation
    }
  }

  /**
   * Genera valores nutricionales variados y realistas según el tipo de comida
   */
  private generateNutritionVariation(mealType: string, dateHash: number): any {
    // Valores base variados según el tipo de comida
    const baseValues = {
      breakfast: {
        protein: [15, 25, 35, 45, 55],    // Desayunos más ligeros en proteína
        carbs: [45, 65, 85, 105, 125],    // Más carbohidratos para energía
        fat: [12, 18, 25, 32, 40]         // Grasas moderadas
      },
      lunch: {
        protein: [35, 45, 55, 65, 75],    // Almuerzos balanceados
        carbs: [55, 75, 95, 115, 135],    // Carbohidratos moderados
        fat: [15, 22, 30, 38, 45]         // Grasas equilibradas
      },
      dinner: {
        protein: [45, 55, 65, 75, 85],    // Cenas más altas en proteína
        carbs: [35, 55, 75, 95, 115],     // Menos carbohidratos por la noche
        fat: [18, 25, 32, 40, 48]         // Grasas moderadas
      }
    }

    const mealValues = baseValues[mealType as keyof typeof baseValues] || baseValues.lunch
    
    // Usar el hash de la fecha para seleccionar valores variados
    const proteinIndex = dateHash % mealValues.protein.length
    const carbsIndex = (dateHash + 1) % mealValues.carbs.length
    const fatIndex = (dateHash + 2) % mealValues.fat.length
    
    const protein = mealValues.protein[proteinIndex]
    const carbs = mealValues.carbs[carbsIndex]
    const fat = mealValues.fat[fatIndex]
    
    // Calcular calorías totales (4 cal/g proteína, 4 cal/g carbohidratos, 9 cal/g grasa)
    const kcal = protein * 4 + carbs * 4 + fat * 9
    
    return {
      kcal: Math.round(kcal),
      protein,
      carbs,
      fat
    }
  }

  /**
   * Genera un hash simple basado en la fecha para crear variedad
   */
  private hashDate(dateString: string): number {
    let hash = 0
    for (let i = 0; i < dateString.length; i++) {
      const char = dateString.charCodeAt(i)
      hash = ((hash << 5) - hash) + char
      hash = hash & hash // Convertir a entero de 32 bits
    }
    return Math.abs(hash)
  }

  /**
   * Obtiene ingredientes base variados según el tipo de comida y fecha
   */
  private getBaseIngredients(mealType: string, date: string): Array<{name: string, quantity: number, unit: string}> {
    const dateHash = this.hashDate(date)
    
    const ingredientSets = {
      breakfast: [
        [
          { name: 'Pan integral', quantity: 80, unit: 'g' },
          { name: 'Aguacate', quantity: 50, unit: 'g' },
          { name: 'Huevo', quantity: 1, unit: 'unidad' },
          { name: 'Aceite de oliva', quantity: 5, unit: 'ml' }
        ],
        [
          { name: 'Avena', quantity: 60, unit: 'g' },
          { name: 'Frutos secos', quantity: 30, unit: 'g' },
          { name: 'Miel', quantity: 10, unit: 'ml' },
          { name: 'Leche de almendras', quantity: 120, unit: 'ml' }
        ],
        [
          { name: 'Yogur de soja', quantity: 150, unit: 'g' },
          { name: 'Granola', quantity: 40, unit: 'g' },
          { name: 'Fresas', quantity: 50, unit: 'g' },
          { name: 'Miel', quantity: 5, unit: 'ml' }
        ]
      ],
      lunch: [
        [
          { name: 'Quinoa', quantity: 80, unit: 'g' },
          { name: 'Pollo', quantity: 120, unit: 'g' },
          { name: 'Tomates cherry', quantity: 100, unit: 'g' },
          { name: 'Aceite de oliva', quantity: 10, unit: 'ml' }
        ],
        [
          { name: 'Lentejas', quantity: 100, unit: 'g' },
          { name: 'Zanahorias', quantity: 80, unit: 'g' },
          { name: 'Cebolla', quantity: 50, unit: 'g' },
          { name: 'Aceite de oliva', quantity: 8, unit: 'ml' }
        ],
        [
          { name: 'Arroz integral', quantity: 100, unit: 'g' },
          { name: 'Ternera', quantity: 120, unit: 'g' },
          { name: 'Brócoli', quantity: 100, unit: 'g' },
          { name: 'Aceite de oliva', quantity: 10, unit: 'ml' }
        ]
      ],
      dinner: [
        [
          { name: 'Salmón', quantity: 150, unit: 'g' },
          { name: 'Brócoli', quantity: 120, unit: 'g' },
          { name: 'Limón', quantity: 1, unit: 'unidad' },
          { name: 'Aceite de oliva', quantity: 8, unit: 'ml' }
        ],
        [
          { name: 'Huevos', quantity: 3, unit: 'unidad' },
          { name: 'Espinacas', quantity: 100, unit: 'g' },
          { name: 'Queso rallado', quantity: 30, unit: 'g' },
          { name: 'Aceite de oliva', quantity: 5, unit: 'ml' }
        ],
        [
          { name: 'Calabacín', quantity: 200, unit: 'g' },
          { name: 'Pollo', quantity: 100, unit: 'g' },
          { name: 'Cebolla', quantity: 50, unit: 'g' },
          { name: 'Aceite de oliva', quantity: 8, unit: 'ml' }
        ]
      ]
    }

    const mealIngredients = ingredientSets[mealType as keyof typeof ingredientSets] || ingredientSets.breakfast
    const ingredientIndex = dateHash % mealIngredients.length
    
    return mealIngredients[ingredientIndex]
  }

  /**
   * Genera múltiples recetas usando IA en lotes más pequeños
   */
  private async generateMultipleRecipesWithAI(planStructure: any, request: PlanGenerationRequestV2): Promise<Recipe[]> {
    const totalRecipes = planStructure.days.length * request.mealsPerDay.length
    console.log(`🤖 Generando ${totalRecipes} recetas con IA en lotes pequeños...`)
    
    // Dividir en lotes de máximo 7 recetas (1 semana)
    const batchSize = 7
    const recipes: Recipe[] = []
    
    for (let i = 0; i < totalRecipes; i += batchSize) {
      const batchEnd = Math.min(i + batchSize, totalRecipes)
      const batchSizeActual = batchEnd - i
      
      console.log(`📦 Generando lote ${Math.floor(i/batchSize) + 1}: recetas ${i+1}-${batchEnd}`)
      
      try {
        const batchRecipes = await this.generateRecipeBatch(
          planStructure, 
          request, 
          i, 
          batchSizeActual
        )
        recipes.push(...batchRecipes)
        console.log(`✅ Lote ${Math.floor(i/batchSize) + 1} completado: ${batchRecipes.length} recetas`)
      } catch (error) {
        console.warn(`⚠️ Error en lote ${Math.floor(i/batchSize) + 1}, usando fallback:`, error)
        // Fallback para este lote
        const fallbackRecipes = this.generateFallbackRecipesForBatch(
          planStructure, 
          request, 
          i, 
          batchSizeActual
        )
        recipes.push(...fallbackRecipes)
      }
    }
    
    console.log(`🎯 Total de recetas generadas: ${recipes.length}`)
    return recipes
  }

  /**
   * Genera un lote de recetas
   */
  private async generateRecipeBatch(
    planStructure: any, 
    request: PlanGenerationRequestV2, 
    startIndex: number, 
    batchSize: number
  ): Promise<Recipe[]> {
    const prompt = this.buildBatchRecipePrompt(planStructure, request, startIndex, batchSize)
    
    try {
      const response = await this.callDeepSeek(prompt)
      const recipesData = this.parseBatchRecipesResponse(response)
      
      // Mapear cada receta a nuestro formato
      const recipes: Recipe[] = []
      for (let i = 0; i < batchSize; i++) {
        const recipeData = recipesData[i] || recipesData[0] // Fallback si no hay suficientes
        const globalIndex = startIndex + i
        const dayIndex = Math.floor(globalIndex / request.mealsPerDay.length)
        const mealTypeIndex = globalIndex % request.mealsPerDay.length
        const day = planStructure.days[dayIndex]
        const mealType = request.mealsPerDay[mealTypeIndex]
        
        const recipe = this.mapAIResponseToRecipe(recipeData, {
          mealType,
          date: day.date,
          profile: request.profile,
          nutritionTarget: this.calculateMealNutritionTarget(planStructure.nutrition_target, request.mealsPerDay.length),
          constraints: planStructure.constraints_summary
        })
        recipes.push(recipe)
      }
      
      return recipes
    } catch (error) {
      console.error(`❌ Error generando lote de recetas:`, error)
      throw error
    }
  }

  /**
   * Genera recetas fallback para un lote específico
   */
  private generateFallbackRecipesForBatch(
    planStructure: any, 
    request: PlanGenerationRequestV2, 
    startIndex: number, 
    batchSize: number
  ): Recipe[] {
    const recipes: Recipe[] = []
    
    for (let i = 0; i < batchSize; i++) {
      const globalIndex = startIndex + i
      const dayIndex = Math.floor(globalIndex / request.mealsPerDay.length)
      const mealTypeIndex = globalIndex % request.mealsPerDay.length
      const day = planStructure.days[dayIndex]
      const mealType = request.mealsPerDay[mealTypeIndex]
      
      const recipeRequest = {
        mealType,
        date: day.date,
        profile: request.profile,
        nutritionTarget: this.calculateMealNutritionTarget(planStructure.nutrition_target, request.mealsPerDay.length),
        constraints: planStructure.constraints_summary
      }
      
      recipes.push(this.generateFallbackRecipe(recipeRequest))
    }
    
    return recipes
  }

  /**
   * Construye prompt para un lote de recetas (más simple y corto)
   */
  private buildBatchRecipePrompt(planStructure: any, request: PlanGenerationRequestV2, startIndex: number, batchSize: number): string {
    const dayIndex = Math.floor(startIndex / request.mealsPerDay.length)
    const day = planStructure.days[dayIndex]
    
    return `Genera ${batchSize} recetas saludables para ${day.date}.

Perfil del usuario:
- Objetivo: ${request.profile.primaryGoal}
- Actividad: ${request.profile.activityLevel}
- Dieta: ${request.profile.dietStyle}
- Alergias: ${request.profile.allergies?.join(', ') || 'Ninguna'}
- Tiempo máximo: ${request.profile.maxTimePerMeal} minutos

Calorías por comida: ${Math.round(planStructure.nutrition_target.kcal_per_day / request.mealsPerDay.length)} kcal

Responde SOLO con un array JSON de ${batchSize} recetas, cada una con:
{
  "name": "Nombre de la receta",
  "prep_time_min": 25,
  "ingredients": [
    {"name": "Ingrediente", "quantity": 100, "unit": "g"}
  ],
  "steps": ["Paso 1", "Paso 2"],
  "nutrition": {
    "kcal": 400,
    "protein": 25,
    "carbs": 45,
    "fat": 15
  }
}`
  }

  /**
   * Parsea respuesta de un lote de recetas con mejor manejo de errores
   */
  private parseBatchRecipesResponse(response: string): any[] {
    try {
      console.log('🔍 Respuesta de lote recibida:', response.substring(0, 200) + '...')
      
      // Limpiar la respuesta
      const cleanedResponse = response.trim()
      
      // Remover markdown si existe
      let processedResponse = cleanedResponse
      if (processedResponse.startsWith('```json')) {
        processedResponse = processedResponse.replace(/```json\n?/, '').replace(/```\n?/, '')
      }
      
      // Buscar JSON usando regex más robusto
      const jsonMatch = processedResponse.match(/\[[\s\S]*\]/)
      if (!jsonMatch) {
        throw new Error('No se encontró array JSON válido en la respuesta')
      }

      const jsonString = jsonMatch[0]
      
      // Intentar parsear con validación adicional
      try {
        const parsed = JSON.parse(jsonString)
        
        if (!Array.isArray(parsed)) {
          throw new Error('La respuesta no es un array válido')
        }
        
        console.log('✅ Array de recetas parseado exitosamente')
        return parsed
        
      } catch (parseError) {
        console.error('❌ Error parseando JSON:', parseError)
        
        // Intentar limpiar el JSON manualmente
        const cleanedJson = this.cleanCorruptedJSON(jsonString)
        if (cleanedJson) {
          const parsed = JSON.parse(cleanedJson)
          console.log('✅ JSON limpiado y parseado exitosamente')
          return parsed
        }
        
        throw new Error('JSON corrupto y no se pudo limpiar')
      }
      
    } catch (error) {
      console.error('❌ Error parseando respuesta del lote:', error)
      throw new Error('Error parseando respuesta del lote: ' + (error as Error).message)
    }
  }

  /**
   * Intenta limpiar JSON corrupto
   */
  private cleanCorruptedJSON(jsonString: string): string | null {
    try {
      // Buscar el último corchete de cierre válido
      let lastValidBracket = -1
      let bracketCount = 0
      
      for (let i = 0; i < jsonString.length; i++) {
        if (jsonString[i] === '[') bracketCount++
        if (jsonString[i] === ']') bracketCount--
        
        if (bracketCount === 0 && jsonString[i] === ']') {
          lastValidBracket = i
        }
      }
      
      if (lastValidBracket > 0) {
        const cleaned = jsonString.substring(0, lastValidBracket + 1)
        // Verificar que sea JSON válido
        JSON.parse(cleaned)
        return cleaned
      }
      
      return null
    } catch {
      return null
    }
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
} 