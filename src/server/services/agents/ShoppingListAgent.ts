interface Ingredient {
  name: string
  quantity: number
  unit: string
}

interface ShoppingListItem {
  name: string
  quantity: number
  unit: string
  category: string
  estimated_price: number
  checked: boolean
}

interface ShoppingList {
  items: ShoppingListItem[]
  total_estimated_cost: number
  categories: string[]
}

export class ShoppingListAgent {
  private static instance: ShoppingListAgent

  private constructor() {}

  static getInstance(): ShoppingListAgent {
    if (!ShoppingListAgent.instance) {
      ShoppingListAgent.instance = new ShoppingListAgent()
    }
    return ShoppingListAgent.instance
  }

  /**
   * Genera una lista de compra optimizada a partir de todas las recetas
   */
  async generateShoppingList(recipes: Array<{ ingredients: Ingredient[] }>): Promise<ShoppingList> {
    console.log('🛒 Agente Lista de Compra: Generando lista de compra optimizada')
    
    try {
      // Consolidar todos los ingredientes
      const consolidatedIngredients = this.consolidateIngredients(recipes)
      
      // Categorizar ingredientes
      const categorizedItems = this.categorizeIngredients(consolidatedIngredients)
      
      // Calcular costos estimados
      const itemsWithPrices = this.estimatePrices(categorizedItems)
      
      // Calcular total
      const totalCost = itemsWithPrices.reduce((sum, item) => sum + item.estimated_price, 0)
      
      // Obtener categorías únicas
      const categories = [...new Set(itemsWithPrices.map(item => item.category))]
      
      const shoppingList: ShoppingList = {
        items: itemsWithPrices,
        total_estimated_cost: totalCost,
        categories
      }
      
      console.log(`✅ Agente Lista de Compra: Lista generada con ${itemsWithPrices.length} items`)
      return shoppingList
      
    } catch (error) {
      console.error('❌ Agente Lista de Compra: Error generando lista:', error)
      throw new Error('Error al generar lista de compra: ' + (error as Error).message)
    }
  }

  /**
   * Consolida ingredientes de múltiples recetas, sumando cantidades
   */
  private consolidateIngredients(recipes: Array<{ ingredients: Ingredient[] }>): Map<string, Ingredient> {
    const consolidated = new Map<string, Ingredient>()
    
    for (const recipe of recipes) {
      for (const ingredient of recipe.ingredients) {
        const key = `${ingredient.name.toLowerCase()}_${ingredient.unit}`
        
        if (consolidated.has(key)) {
          const existing = consolidated.get(key)!
          existing.quantity += ingredient.quantity
        } else {
          consolidated.set(key, { ...ingredient })
        }
      }
    }
    
    return consolidated
  }

  /**
   * Categoriza ingredientes por tipo de producto
   */
  private categorizeIngredients(ingredients: Map<string, Ingredient>): ShoppingListItem[] {
    const categorized: ShoppingListItem[] = []
    
    for (const ingredient of ingredients.values()) {
      const category = this.determineCategory(ingredient.name)
      
      categorized.push({
        name: ingredient.name,
        quantity: ingredient.quantity,
        unit: ingredient.unit,
        category,
        estimated_price: 0, // Se calculará después
        checked: false
      })
    }
    
    // Ordenar por categoría y luego por nombre
    return categorized.sort((a, b) => {
      if (a.category !== b.category) {
        return a.category.localeCompare(b.category)
      }
      return a.name.localeCompare(b.name)
    })
  }

  /**
   * Determina la categoría de un ingrediente basado en su nombre
   */
  private determineCategory(ingredientName: string): string {
    const name = ingredientName.toLowerCase()
    
    // Categorías principales
    if (name.includes('pollo') || name.includes('ternera') || name.includes('cerdo') || 
        name.includes('pescado') || name.includes('salmón') || name.includes('atún') ||
        name.includes('huevo') || name.includes('huevos')) {
      return 'Proteínas'
    }
    
    if (name.includes('arroz') || name.includes('pasta') || name.includes('quinoa') ||
        name.includes('lentejas') || name.includes('garbanzos') || name.includes('pan') ||
        name.includes('avena')) {
      return 'Carbohidratos'
    }
    
    if (name.includes('brócoli') || name.includes('espinacas') || name.includes('zanahoria') ||
        name.includes('tomate') || name.includes('cebolla') || name.includes('ajo') ||
        name.includes('pimiento') || name.includes('pepino') || name.includes('calabacín')) {
      return 'Verduras'
    }
    
    if (name.includes('manzana') || name.includes('plátano') || name.includes('fresas') ||
        name.includes('arándanos') || name.includes('naranja')) {
      return 'Frutas'
    }
    
    if (name.includes('leche') || name.includes('yogur') || name.includes('queso') ||
        name.includes('mantequilla')) {
      return 'Lácteos'
    }
    
    if (name.includes('aceite') || name.includes('miel') || name.includes('azúcar') ||
        name.includes('sal') || name.includes('pimienta')) {
      return 'Condimentos'
    }
    
    if (name.includes('nueces') || name.includes('almendras') || name.includes('semillas')) {
      return 'Frutos Secos'
    }
    
    return 'Otros'
  }

  /**
   * Estima precios para cada ingrediente
   */
  private estimatePrices(items: ShoppingListItem[]): ShoppingListItem[] {
    const priceEstimates: Record<string, number> = {
      'Proteínas': 15,      // €/kg promedio
      'Carbohidratos': 3,   // €/kg promedio
      'Verduras': 2,        // €/kg promedio
      'Frutas': 4,          // €/kg promedio
      'Lácteos': 8,         // €/kg promedio
      'Condimentos': 20,    // €/kg promedio
      'Frutos Secos': 25,   // €/kg promedio
      'Otros': 10           // €/kg promedio
    }
    
    return items.map(item => {
      let estimatedPrice = 0
      
      // Convertir a kg para estimar precio
      const quantityInKg = this.convertToKg(item.quantity, item.unit)
      const pricePerKg = priceEstimates[item.category] || 10
      
      estimatedPrice = quantityInKg * pricePerKg
      
      return {
        ...item,
        estimated_price: Math.round(estimatedPrice * 100) / 100 // Redondear a 2 decimales
      }
    })
  }

  /**
   * Convierte diferentes unidades a kilogramos para estimar precios
   */
  private convertToKg(quantity: number, unit: string): number {
    const unitLower = unit.toLowerCase()
    
    switch (unitLower) {
      case 'kg':
        return quantity
      case 'g':
        return quantity / 1000
      case 'l':
        return quantity // 1L ≈ 1kg para líquidos
      case 'ml':
        return quantity / 1000
      case 'unidad':
        return 0.2 // Estimación promedio por unidad
      case 'rebanadas':
        return 0.05 // Estimación por rebanada
      case 'cucharada':
        return 0.015 // 15g por cucharada
      case 'cucharadita':
        return 0.005 // 5g por cucharadita
      case 'pizca':
        return 0.001 // 1g por pizca
      default:
        return quantity * 0.1 // Estimación genérica
    }
  }
} 