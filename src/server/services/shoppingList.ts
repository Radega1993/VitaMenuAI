import type { ShoppingList, ShoppingListItem, Ingredient } from '@/schemas/plan'
import type { WeeklyPlan } from '@/schemas/plan'

export class ShoppingListService {
    private static instance: ShoppingListService

    static getInstance(): ShoppingListService {
        if (!ShoppingListService.instance) {
            ShoppingListService.instance = new ShoppingListService()
        }
        return ShoppingListService.instance
    }

    generateShoppingList(weeklyPlan: WeeklyPlan): ShoppingList {
        const allIngredients: Map<string, ShoppingListItem> = new Map()

        // Collect all ingredients from all meals
        weeklyPlan.meals.forEach(meal => {
            const recipe = meal.recipe
            const servings = meal.servings

            recipe.ingredients.forEach(ingredient => {
                const key = this.normalizeIngredientKey(ingredient)

                if (allIngredients.has(key)) {
                    // Add to existing ingredient
                    const existing = allIngredients.get(key)!
                    existing.quantity += ingredient.quantity * servings
                    existing.recipes?.push(recipe.name)
                } else {
                    // Create new ingredient
                    allIngredients.set(key, {
                        category: ingredient.category,
                        name: ingredient.name,
                        quantity: ingredient.quantity * servings,
                        unit: ingredient.unit,
                        recipes: [recipe.name],
                        notes: ingredient.notes
                    })
                }
            })
        })

        // Convert to array and normalize units
        const items = Array.from(allIngredients.values()).map(item =>
            this.normalizeQuantities(item)
        )

        // Sort by category and name
        const sortedItems = this.sortByCategory(items)

        // Calculate totals
        const totalItems = sortedItems.length
        const estimatedCost = this.estimateCost(sortedItems)

        return {
            items: sortedItems,
            totalItems,
            estimatedCost
        }
    }

    private normalizeIngredientKey(ingredient: Ingredient): string {
        // Create a unique key for each ingredient based on name and unit
        return `${ingredient.name.toLowerCase().trim()}_${ingredient.unit.toLowerCase()}`
    }

    private normalizeQuantities(item: ShoppingListItem): ShoppingListItem {
        const normalized = { ...item }

        // Normalize common units
        switch (item.unit.toLowerCase()) {
            case 'g':
            case 'gramos':
            case 'gramo':
                normalized.unit = 'g'
                break
            case 'kg':
            case 'kilos':
            case 'kilo':
                normalized.unit = 'kg'
                normalized.quantity = item.quantity * 1000
                break
            case 'ml':
            case 'mililitros':
            case 'mililitro':
                normalized.unit = 'ml'
                break
            case 'l':
            case 'litros':
            case 'litro':
                normalized.unit = 'l'
                normalized.quantity = item.quantity * 1000
                break
            case 'unidad':
            case 'unidades':
            case 'ud':
            case 'uds':
                normalized.unit = 'unidad'
                break
            case 'cucharada':
            case 'cucharadas':
            case 'cda':
            case 'cdas':
                normalized.unit = 'cucharada'
                break
            case 'cucharadita':
            case 'cucharaditas':
            case 'cdta':
            case 'cdtas':
                normalized.unit = 'cucharadita'
                break
            default:
                normalized.unit = item.unit
        }

        // Round quantities appropriately
        if (normalized.unit === 'g' || normalized.unit === 'ml') {
            normalized.quantity = Math.round(normalized.quantity)
        } else if (normalized.unit === 'kg' || normalized.unit === 'l') {
            normalized.quantity = Math.round(normalized.quantity * 10) / 10
        } else {
            normalized.quantity = Math.round(normalized.quantity * 10) / 10
        }

        return normalized
    }

    private sortByCategory(items: ShoppingListItem[]): ShoppingListItem[] {
        // Define category order
        const categoryOrder = [
            'Frutas',
            'Verduras',
            'Carne',
            'Pescado',
            'Lácteos',
            'Huevos',
            'Cereales',
            'Legumbres',
            'Frutos secos',
            'Aceites',
            'Especias',
            'Endulzantes',
            'Otros'
        ]

        return items.sort((a, b) => {
            const aIndex = categoryOrder.indexOf(a.category) !== -1 ? categoryOrder.indexOf(a.category) : categoryOrder.length
            const bIndex = categoryOrder.indexOf(b.category) !== -1 ? categoryOrder.indexOf(b.category) : categoryOrder.length

            if (aIndex !== bIndex) {
                return aIndex - bIndex
            }

            return a.name.localeCompare(b.name)
        })
    }

    private estimateCost(items: ShoppingListItem[]): number {
        // Rough cost estimation based on categories
        const categoryCosts: Record<string, number> = {
            'Frutas': 2.5,      // €/kg average
            'Verduras': 2.0,    // €/kg average
            'Carne': 8.0,       // €/kg average
            'Pescado': 12.0,    // €/kg average
            'Lácteos': 3.0,     // €/kg average
            'Huevos': 0.3,      // €/unit average
            'Cereales': 2.0,    // €/kg average
            'Legumbres': 3.0,   // €/kg average
            'Frutos secos': 8.0, // €/kg average
            'Aceites': 6.0,     // €/l average
            'Especias': 15.0,   // €/kg average
            'Endulzantes': 4.0, // €/kg average
            'Otros': 5.0        // €/kg average
        }

        let totalCost = 0

        items.forEach(item => {
            const baseCost = categoryCosts[item.category] || categoryCosts['Otros']
            let itemCost = 0

            if (item.unit === 'g' || item.unit === 'ml') {
                itemCost = (item.quantity / 1000) * baseCost
            } else if (item.unit === 'kg' || item.unit === 'l') {
                itemCost = item.quantity * baseCost
            } else if (item.unit === 'unidad') {
                itemCost = item.quantity * (baseCost / 10) // Rough estimate for units
            } else {
                itemCost = (item.quantity / 100) * baseCost // Rough estimate for other units
            }

            totalCost += itemCost
        })

        return Math.round(totalCost * 100) / 100 // Round to 2 decimal places
    }

    // Group items by shopping location
    groupByShoppingLocation(items: ShoppingListItem[], shoppingPlaces: string[]): Record<string, ShoppingListItem[]> {
        const grouped: Record<string, ShoppingListItem[]> = {
            supermarket: [],
            bio: [],
            online: [],
            mixed: []
        }

        items.forEach(item => {
            // Determine best shopping place for each item
            const bestPlace = this.determineShoppingPlace(item, shoppingPlaces)
            grouped[bestPlace].push(item)
        })

        return grouped
    }

    private determineShoppingPlace(item: ShoppingListItem, shoppingPlaces: string[]): string {
        // Bio/organic items
        const bioItems = ['quinoa', 'chia', 'linaza', 'espirulina', 'miso', 'tempeh', 'tofu orgánico']
        if (bioItems.some(bioItem => item.name.toLowerCase().includes(bioItem))) {
            return shoppingPlaces.includes('bio') ? 'bio' : 'supermarket'
        }

        // Online items (bulk or specialty)
        const onlineItems = ['especias', 'frutos secos', 'aceites especiales', 'suplementos']
        if (onlineItems.some(onlineItem => item.name.toLowerCase().includes(onlineItem))) {
            return shoppingPlaces.includes('online') ? 'online' : 'supermarket'
        }

        // Default to supermarket
        return 'supermarket'
    }

    // Export shopping list as text
    exportAsText(shoppingList: ShoppingList): string {
        let text = 'LISTA DE LA COMPRA\n'
        text += '==================\n\n'

        let currentCategory = ''

        shoppingList.items.forEach(item => {
            if (item.category !== currentCategory) {
                currentCategory = item.category
                text += `\n${currentCategory.toUpperCase()}:\n`
            }

            text += `• ${item.name}: ${item.quantity} ${item.unit}`
            if (item.notes) {
                text += ` (${item.notes})`
            }
            text += '\n'
        })

        text += `\nTotal: ${shoppingList.totalItems} artículos`
        if (shoppingList.estimatedCost) {
            text += `\nCoste estimado: ${shoppingList.estimatedCost}€`
        }

        return text
    }

    // Export shopping list as CSV
    exportAsCSV(shoppingList: ShoppingList): string {
        let csv = 'Categoría,Nombre,Cantidad,Unidad,Notas\n'

        shoppingList.items.forEach(item => {
            csv += `${item.category},"${item.name}",${item.quantity},${item.unit},"${item.notes || ''}"\n`
        })

        return csv
    }

    // Filter shopping list by category
    filterByCategory(shoppingList: ShoppingList, categories: string[]): ShoppingList {
        const filteredItems = shoppingList.items.filter(item =>
            categories.includes(item.category)
        )

        return {
            items: filteredItems,
            totalItems: filteredItems.length,
            estimatedCost: this.estimateCost(filteredItems)
        }
    }

    // Remove items that user already has
    removeExistingItems(shoppingList: ShoppingList, existingItems: string[]): ShoppingList {
        const filteredItems = shoppingList.items.filter(item =>
            !existingItems.some(existing =>
                item.name.toLowerCase().includes(existing.toLowerCase())
            )
        )

        return {
            items: filteredItems,
            totalItems: filteredItems.length,
            estimatedCost: this.estimateCost(filteredItems)
        }
    }
}

export const shoppingListService = ShoppingListService.getInstance() 