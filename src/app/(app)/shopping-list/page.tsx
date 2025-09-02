'use client'

import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/useAuth'
import { useWeeklyPlan } from '@/hooks/useWeeklyPlan'
import { Loader2 } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function ShoppingListPage() {
    const { isAuthenticated, isLoading } = useAuth()
    const { plan, isLoading: planLoading, error } = useWeeklyPlan()
    const router = useRouter()
    const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set())

    // Redirigir si no está autenticado
    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            router.push('/auth/signin?callbackUrl=/shopping-list')
        }
    }, [isAuthenticated, isLoading, router])

    // Mostrar loading mientras verifica autenticación
    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p>Verificando autenticación...</p>
                </div>
            </div>
        )
    }

    // Mostrar mensaje si no está autenticado
    if (!isAuthenticated) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold mb-4">Acceso Denegado</h1>
                    <p className="text-gray-600 mb-4">Necesitas iniciar sesión para acceder a la lista de compra</p>
                    <Button asChild>
                        <a href="/auth/signin">Iniciar Sesión</a>
                    </Button>
                </div>
            </div>
        )
    }

    // Mostrar loading mientras carga el plan
    if (planLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <Loader2 className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4" />
                    <p>Generando tu lista de compra personalizada...</p>
                </div>
            </div>
        )
    }

    // Mostrar error si hay problema
    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold mb-4 text-red-600">Error</h1>
                    <p className="text-gray-600 mb-4">No se pudo cargar la lista de compra</p>
                    <Button onClick={() => window.location.reload()}>
                        Reintentar
                    </Button>
                </div>
            </div>
        )
    }

    // Si no hay plan o lista de compra, mostrar mensaje
    if (!plan || !plan.shoppingList || !plan.shoppingList.items) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold mb-4">No hay lista de compra disponible</h1>
                    <p className="text-gray-600 mb-4">Tu plan nutricional se está generando</p>
                    <Button onClick={() => window.location.reload()}>
                        Actualizar
                    </Button>
                </div>
            </div>
        )
    }

    // Función para manejar el cambio de estado de los checkboxes
    const handleItemToggle = (itemKey: string) => {
        const newCheckedItems = new Set(checkedItems)
        if (newCheckedItems.has(itemKey)) {
            newCheckedItems.delete(itemKey)
        } else {
            newCheckedItems.add(itemKey)
        }
        setCheckedItems(newCheckedItems)
    }

    // Función para obtener el nombre de la categoría
    const getCategoryName = (category: string) => {
        const categoryNames: { [key: string]: string } = {
            'fruits_vegetables': 'Frutas y Verduras',
            'proteins': 'Proteínas',
            'dairy': 'Lácteos',
            'grains_cereals': 'Granos y Cereales',
            'condiments_spices': 'Condimentos y Especias',
            'beverages': 'Bebidas',
            'snacks': 'Snacks',
            'frozen': 'Congelados'
        }
        return categoryNames[category] || category
    }

    // Función para estimar el precio de un ingrediente
    const estimatePrice = (ingredient: any) => {
        const basePrices: { [key: string]: number } = {
            'fruits_vegetables': 0.02, // €/g
            'proteins': 0.08, // €/g
            'dairy': 0.04, // €/g
            'grains_cereals': 0.003, // €/g
            'condiments_spices': 0.05, // €/g
            'beverages': 0.001, // €/ml
            'snacks': 0.03, // €/g
            'frozen': 0.04 // €/g
        }
        
        const basePrice = basePrices[ingredient.category] || 0.02
        const quantity = ingredient.quantity || 100
        return (basePrice * quantity).toFixed(2)
    }

    // Procesar los items de la lista de compra
    const shoppingItems = plan.shoppingList.items.map((item: any, index: number) => ({
        ...item,
        id: item.id || `item-${index}`,
        price: `€${estimatePrice(item)}`,
        checked: checkedItems.has(item.id || `item-${index}`)
    }))

    // Agrupar items por categoría
    const categories = shoppingItems.reduce((acc: any, item: any) => {
        const category = item.category || 'otros'
        if (!acc[category]) {
            acc[category] = []
        }
        acc[category].push(item)
        return acc
    }, {})

    const totalItems = shoppingItems.length
    const totalPrice = shoppingItems.reduce((sum, item) => sum + parseFloat(item.price.replace('€', '')), 0)
    const checkedCount = checkedItems.size

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Lista de Compra</h1>
                    <p className="text-gray-600">Ingredientes para tu plan semanal</p>
                </div>
                <div className="flex space-x-3">
                    <Button variant="outline">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        Exportar
                    </Button>
                    <Button onClick={() => window.location.reload()}>
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                        Actualizar Lista
                    </Button>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                    <div className="flex items-center">
                        <div className="p-2 bg-blue-100 rounded-lg">
                            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                            </svg>
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Total de Artículos</p>
                            <p className="text-2xl font-bold text-gray-900">{totalItems}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                    <div className="flex items-center">
                        <div className="p-2 bg-green-100 rounded-lg">
                            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                            </svg>
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Costo Estimado</p>
                            <p className="text-2xl font-bold text-gray-900">€{totalPrice.toFixed(2)}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                    <div className="flex items-center">
                        <div className="p-2 bg-purple-100 rounded-lg">
                            <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                            </svg>
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Comprados</p>
                            <p className="text-2xl font-bold text-gray-900">{checkedCount}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Shopping List */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                    <h2 className="text-xl font-semibold text-gray-900">Lista de Ingredientes</h2>
                </div>

                <div className="divide-y divide-gray-200">
                    {Object.entries(categories).map(([categoryKey, items]: [string, any]) => (
                        <div key={categoryKey} className="p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-medium text-gray-900">{getCategoryName(categoryKey)}</h3>
                                <div className="flex items-center space-x-2">
                                    <span className="text-sm text-gray-500">
                                        {items.length} artículos
                                    </span>
                                    <Button variant="ghost" size="sm">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </Button>
                                </div>
                            </div>

                            <div className="space-y-3">
                                {items.map((item: any, itemIndex: number) => (
                                    <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                        <div className="flex items-center space-x-3">
                                            <input
                                                type="checkbox"
                                                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                                checked={item.checked}
                                                onChange={() => handleItemToggle(item.id)}
                                            />
                                            <div>
                                                <p className="font-medium text-gray-900">{item.name}</p>
                                                <p className="text-sm text-gray-500">{item.quantity} {item.unit}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-4">
                                            <span className="font-medium text-gray-900">{item.price}</span>
                                            <Button variant="ghost" size="sm">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                                </svg>
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Tips */}
            <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">💡 Consejos para tu compra</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-start space-x-3">
                        <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mt-0.5">
                            1
                        </div>
                        <div>
                            <p className="font-medium text-gray-900">Compra productos de temporada</p>
                            <p className="text-sm text-gray-600">Son más frescos y económicos</p>
                        </div>
                    </div>
                    <div className="flex items-start space-x-3">
                        <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mt-0.5">
                            2
                        </div>
                        <div>
                            <p className="font-medium text-gray-900">Revisa tu despensa</p>
                            <p className="text-sm text-gray-600">Evita comprar lo que ya tienes</p>
                        </div>
                    </div>
                    <div className="flex items-start space-x-3">
                        <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mt-0.5">
                            3
                        </div>
                        <div>
                            <p className="font-medium text-gray-900">Compra en grandes cantidades</p>
                            <p className="text-sm text-gray-600">Para productos no perecederos</p>
                        </div>
                    </div>
                    <div className="flex items-start space-x-3">
                        <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mt-0.5">
                            4
                        </div>
                        <div>
                            <p className="font-medium text-gray-900">Lleva bolsas reutilizables</p>
                            <p className="text-sm text-gray-600">Ayuda al medio ambiente</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
} 