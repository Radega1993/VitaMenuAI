import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function PlanPage() {
    const weekDays = [
        { day: 'Lunes', date: '26 Ago' },
        { day: 'Martes', date: '27 Ago' },
        { day: 'Miércoles', date: '28 Ago' },
        { day: 'Jueves', date: '29 Ago' },
        { day: 'Viernes', date: '30 Ago' },
        { day: 'Sábado', date: '31 Ago' },
        { day: 'Domingo', date: '1 Sep' }
    ]

    const meals = [
        {
            name: 'Desayuno',
            time: '8:00',
            calories: 320,
            protein: 15,
            carbs: 45,
            fat: 12
        },
        {
            name: 'Almuerzo',
            time: '13:00',
            calories: 450,
            protein: 25,
            carbs: 55,
            fat: 18
        },
        {
            name: 'Cena',
            time: '20:00',
            calories: 380,
            protein: 30,
            carbs: 35,
            fat: 15
        }
    ]

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Mi Plan Nutricional</h1>
                    <p className="text-gray-600">Semana del 26 de agosto al 1 de septiembre, 2024</p>
                </div>
                <div className="flex space-x-3">
                    <Button variant="outline">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        Exportar PDF
                    </Button>
                    <Button>
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                        Generar Nuevo Plan
                    </Button>
                </div>
            </div>

            {/* Stats Summary */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                    <div className="flex items-center">
                        <div className="p-2 bg-blue-100 rounded-lg">
                            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                            </svg>
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Calorías Totales</p>
                            <p className="text-2xl font-bold text-gray-900">14,700</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                    <div className="flex items-center">
                        <div className="p-2 bg-green-100 rounded-lg">
                            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Proteínas</p>
                            <p className="text-2xl font-bold text-gray-900">735g</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                    <div className="flex items-center">
                        <div className="p-2 bg-yellow-100 rounded-lg">
                            <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Carbohidratos</p>
                            <p className="text-2xl font-bold text-gray-900">1,575g</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                    <div className="flex items-center">
                        <div className="p-2 bg-red-100 rounded-lg">
                            <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Grasas</p>
                            <p className="text-2xl font-bold text-gray-900">315g</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Weekly Plan */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                    <h2 className="text-xl font-semibold text-gray-900">Plan Semanal</h2>
                </div>

                <div className="overflow-x-auto">
                    <div className="min-w-full">
                        {/* Header */}
                        <div className="grid grid-cols-8 gap-4 p-6 border-b border-gray-200 bg-gray-50">
                            <div className="font-medium text-gray-900">Comida</div>
                            {weekDays.map((day, index) => (
                                <div key={index} className="text-center">
                                    <div className="font-medium text-gray-900">{day.day}</div>
                                    <div className="text-sm text-gray-500">{day.date}</div>
                                </div>
                            ))}
                        </div>

                        {/* Meals */}
                        {meals.map((meal, mealIndex) => (
                            <div key={mealIndex} className="grid grid-cols-8 gap-4 p-6 border-b border-gray-200">
                                <div className="flex flex-col">
                                    <div className="font-medium text-gray-900">{meal.name}</div>
                                    <div className="text-sm text-gray-500">{meal.time}</div>
                                    <div className="text-xs text-gray-400 mt-1">
                                        {meal.calories} cal • P: {meal.protein}g • C: {meal.carbs}g • G: {meal.fat}g
                                    </div>
                                </div>

                                {weekDays.map((day, dayIndex) => (
                                    <div key={dayIndex} className="text-center">
                                        <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
                                            <div className="text-sm font-medium text-gray-900 mb-1">
                                                {mealIndex === 0 ? 'Avena con frutas' :
                                                    mealIndex === 1 ? 'Ensalada César' : 'Pollo al horno'}
                                            </div>
                                            <div className="text-xs text-gray-600">
                                                {meal.calories} cal
                                            </div>
                                            <div className="mt-2">
                                                <Link href={`/recipes/${dayIndex}-${mealIndex}`}>
                                                    <Button variant="ghost" size="sm" className="text-xs">
                                                        Ver receta
                                                    </Button>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Shopping List Link */}
            <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900">Lista de Compra</h3>
                        <p className="text-gray-600">Todos los ingredientes necesarios para esta semana</p>
                    </div>
                    <Link href="/shopping-list">
                        <Button>
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                            </svg>
                            Ver Lista de Compra
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    )
} 