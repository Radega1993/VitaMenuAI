import { Button } from '@/components/ui/button'

export default function ShoppingListPage() {
    const categories = [
        {
            name: 'Frutas y Verduras',
            items: [
                { name: 'Plátanos', quantity: '6 unidades', price: '€2.50', checked: false },
                { name: 'Manzanas', quantity: '4 unidades', price: '€3.20', checked: false },
                { name: 'Espinacas', quantity: '200g', price: '€1.80', checked: false },
                { name: 'Tomates', quantity: '500g', price: '€2.40', checked: false },
                { name: 'Cebollas', quantity: '3 unidades', price: '€1.50', checked: false },
                { name: 'Zanahorias', quantity: '500g', price: '€1.20', checked: false }
            ]
        },
        {
            name: 'Proteínas',
            items: [
                { name: 'Pechuga de pollo', quantity: '1kg', price: '€8.50', checked: false },
                { name: 'Salmón', quantity: '400g', price: '€12.00', checked: false },
                { name: 'Huevos', quantity: '12 unidades', price: '€3.50', checked: false },
                { name: 'Atún en lata', quantity: '2 latas', price: '€4.00', checked: false }
            ]
        },
        {
            name: 'Lácteos',
            items: [
                { name: 'Leche', quantity: '2L', price: '€2.20', checked: false },
                { name: 'Yogur griego', quantity: '500g', price: '€3.80', checked: false },
                { name: 'Queso feta', quantity: '200g', price: '€4.50', checked: false }
            ]
        },
        {
            name: 'Granos y Cereales',
            items: [
                { name: 'Avena', quantity: '500g', price: '€2.80', checked: false },
                { name: 'Arroz integral', quantity: '1kg', price: '€3.50', checked: false },
                { name: 'Pan integral', quantity: '1 unidad', price: '€2.20', checked: false },
                { name: 'Pasta integral', quantity: '500g', price: '€2.90', checked: false }
            ]
        },
        {
            name: 'Condimentos y Especias',
            items: [
                { name: 'Aceite de oliva', quantity: '500ml', price: '€6.50', checked: false },
                { name: 'Sal marina', quantity: '1kg', price: '€2.80', checked: false },
                { name: 'Pimienta negra', quantity: '100g', price: '€3.20', checked: false },
                { name: 'Orégano', quantity: '50g', price: '€2.50', checked: false }
            ]
        }
    ]

    const totalItems = categories.reduce((acc, category) => acc + category.items.length, 0)
    const totalPrice = categories.reduce((acc, category) =>
        acc + category.items.reduce((sum, item) => sum + parseFloat(item.price.replace('€', '')), 0), 0
    )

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
                    <Button>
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
                            <p className="text-sm font-medium text-gray-600">Categorías</p>
                            <p className="text-2xl font-bold text-gray-900">{categories.length}</p>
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
                    {categories.map((category, categoryIndex) => (
                        <div key={categoryIndex} className="p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-medium text-gray-900">{category.name}</h3>
                                <div className="flex items-center space-x-2">
                                    <span className="text-sm text-gray-500">
                                        {category.items.length} artículos
                                    </span>
                                    <Button variant="ghost" size="sm">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </Button>
                                </div>
                            </div>

                            <div className="space-y-3">
                                {category.items.map((item, itemIndex) => (
                                    <div key={itemIndex} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                        <div className="flex items-center space-x-3">
                                            <input
                                                type="checkbox"
                                                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                                checked={item.checked}
                                            />
                                            <div>
                                                <p className="font-medium text-gray-900">{item.name}</p>
                                                <p className="text-sm text-gray-500">{item.quantity}</p>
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