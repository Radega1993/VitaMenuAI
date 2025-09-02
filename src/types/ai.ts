/**
 * Tipos para el servicio de IA
 */

// Tipos de respuesta de DeepSeek
export interface DeepSeekMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

export interface DeepSeekResponse {
  choices: Array<{
    message: {
      content: string
    }
  }>
  usage?: {
    prompt_tokens: number
    completion_tokens: number
    total_tokens: number
  }
}

// Tipos para el servicio de IA
export interface AIServiceConfig {
  apiKey: string
  model: string
  temperature: number
  maxTokens: number
  timeout: number
}

// Tipos para la generación de planes
export interface PlanGenerationOptions {
  includeShoppingList?: boolean
  includeNutritionalAnalysis?: boolean
  optimizeForBudget?: boolean
  optimizeForTime?: boolean
  includeSubstitutions?: boolean
}

// Tipos para el feedback del usuario
export interface UserFeedback {
  likedRecipes?: string[]
  dislikedRecipes?: string[]
  preferredCuisines?: string[]
  timeConstraints?: number
  budgetAdjustment?: 'lower' | 'same' | 'higher'
  tastePreferences?: {
    spicy: 'low' | 'medium' | 'high'
    sweet: 'low' | 'medium' | 'high'
    salty: 'low' | 'medium' | 'high'
    sour: 'low' | 'medium' | 'high'
  }
  texturePreferences?: {
    crunchy: 'low' | 'medium' | 'high'
    soft: 'low' | 'medium' | 'high'
    creamy: 'low' | 'medium' | 'high'
  }
}

// Tipos para la optimización de recetas
export interface RecipeOptimizationRequest {
  originalRecipe: any
  constraints: {
    maxTime?: number
    maxIngredients?: number
    skillLevel?: 'beginner' | 'intermediate' | 'advanced'
    equipment?: string[]
    budget?: 'low' | 'medium' | 'high'
  }
  preferences: {
    cuisines?: string[]
    flavors?: string[]
    textures?: string[]
  }
}

// Tipos para el análisis nutricional
export interface NutritionalAnalysis {
  totalCalories: number
  totalProtein: number
  totalCarbs: number
  totalFat: number
  totalFiber: number
  vitamins: {
    vitaminA?: number
    vitaminC?: number
    vitaminD?: number
    vitaminE?: number
    vitaminK?: number
    vitaminB12?: number
  }
  minerals: {
    calcium?: number
    iron?: number
    magnesium?: number
    potassium?: number
    zinc?: number
  }
  healthScore: number // 0-100
  recommendations: string[]
}

// Tipos para la generación de listas de compra
export interface ShoppingListGenerationRequest {
  plan: any
  preferences: {
    shoppingPlaces?: string[]
    budget?: 'low' | 'medium' | 'high'
    organic?: boolean
    local?: boolean
    seasonal?: boolean
  }
  existingIngredients?: string[]
}

// Tipos para el servicio de recomendaciones
export interface RecommendationRequest {
  userProfile: any
  currentPlan?: any
  userHistory?: any
  preferences: {
    cuisines?: string[]
    ingredients?: string[]
    cookingMethods?: string[]
    timeConstraints?: number
    budget?: 'low' | 'medium' | 'high'
  }
}

// Tipos para el análisis de costos
export interface CostAnalysis {
  totalCost: number
  costPerMeal: number
  costPerServing: number
  costBreakdown: {
    proteins: number
    vegetables: number
    grains: number
    dairy: number
    spices: number
    other: number
  }
  budgetRecommendations: string[]
  costSavingTips: string[]
}

// Tipos para la validación de recetas
export interface RecipeValidationResult {
  isValid: boolean
  errors: string[]
  warnings: string[]
  suggestions: string[]
  nutritionalAccuracy: number // 0-100
  cookingTimeAccuracy: number // 0-100
  ingredientAvailability: number // 0-100
}

// Tipos para el servicio de IA en tiempo real
export interface RealTimeAIService {
  generateRecipeVariation(recipe: any, variation: string): Promise<any>
  suggestSubstitutions(ingredient: string, reason: string): Promise<string[]>
  answerCookingQuestion(question: string, context: any): Promise<string>
  provideCookingTips(recipe: any, step: number): Promise<string[]>
} 