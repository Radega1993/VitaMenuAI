import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function DashboardPage() {
    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                    <p className="text-gray-600">Bienvenido de vuelta, aquí tienes un resumen de tu plan nutricional</p>
                </div>
                <Link href="/onboarding">
                    <Button>Completar Perfil</Button>
                </Link>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                    <div className="flex items-center">
                        <div className="p-2 bg-blue-100 rounded-lg">
                            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                            </svg>
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Calorías Objetivo</p>
                            <p className="text-2xl font-bold text-gray-900">2,100</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                    <div className="flex items-center">
                        <div className="p-2 bg-green-100 rounded-lg">
                            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                            </svg>
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Recetas Generadas</p>
                            <p className="text-2xl font-bold text-gray-900">21</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                    <div className="flex items-center">
                        <div className="p-2 bg-purple-100 rounded-lg">
                            <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                            </svg>
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Listas de Compra</p>
                            <p className="text-2xl font-bold text-gray-900">3</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                    <div className="flex items-center">
                        <div className="p-2 bg-orange-100 rounded-lg">
                            <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Días Activo</p>
                            <p className="text-2xl font-bold text-gray-900">14</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Current Plan */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                    <h2 className="text-xl font-semibold text-gray-900">Tu Plan de Esta Semana</h2>
                    <p className="text-gray-600">Plan generado el 29 de agosto, 2024</p>
                </div>
                <div className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
                        {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map((day, index) => (
                            <div key={day} className="text-center">
                                <div className="text-sm font-medium text-gray-900 mb-2">{day}</div>
                                <div className="bg-blue-50 rounded-lg p-3">
                                    <div className="text-xs text-gray-600 mb-1">Desayuno</div>
                                    <div className="text-xs font-medium text-gray-900">Avena con frutas</div>
                                    <div className="text-xs text-gray-600 mt-1">Lunch</div>
                                    <div className="text-xs font-medium text-gray-900">Ensalada César</div>
                                    <div className="text-xs text-gray-600 mt-1">Cena</div>
                                    <div className="text-xs font-medium text-gray-900">Pollo al horno</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-sm text-gray-600">Calorías totales: <span className="font-medium text-gray-900">14,700</span></p>
                            <p className="text-sm text-gray-600">Proteínas: <span className="font-medium text-gray-900">735g</span></p>
                        </div>
                        <Link href="/plan">
                            <Button variant="outline">Ver Plan Completo</Button>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Acciones Rápidas</h3>
                    <div className="space-y-3">
                        <Link href="/plan">
                            <Button variant="outline" className="w-full justify-start">
                                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                </svg>
                                Generar Nuevo Plan
                            </Button>
                        </Link>
                        <Link href="/shopping-list">
                            <Button variant="outline" className="w-full justify-start">
                                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                                </svg>
                                Ver Lista de Compra
                            </Button>
                        </Link>
                        <Link href="/recipes">
                            <Button variant="outline" className="w-full justify-start">
                                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                </svg>
                                Explorar Recetas
                            </Button>
                        </Link>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Próximas Comidas</h3>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                            <div>
                                <p className="font-medium text-gray-900">Desayuno</p>
                                <p className="text-sm text-gray-600">Avena con frutas y nueces</p>
                            </div>
                            <div className="text-right">
                                <p className="text-sm font-medium text-gray-900">320 cal</p>
                                <p className="text-xs text-gray-500">15 min</p>
                            </div>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                            <div>
                                <p className="font-medium text-gray-900">Almuerzo</p>
                                <p className="text-sm text-gray-600">Ensalada César con pollo</p>
                            </div>
                            <div className="text-right">
                                <p className="text-sm font-medium text-gray-900">450 cal</p>
                                <p className="text-xs text-gray-500">20 min</p>
                            </div>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                            <div>
                                <p className="font-medium text-gray-900">Cena</p>
                                <p className="text-sm text-gray-600">Salmón al horno con verduras</p>
                            </div>
                            <div className="text-right">
                                <p className="text-sm font-medium text-gray-900">380 cal</p>
                                <p className="text-xs text-gray-500">25 min</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
} 