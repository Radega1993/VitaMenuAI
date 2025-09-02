'use client'

import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/useAuth'
import { useWeeklyPlan } from '@/hooks/useWeeklyPlan'
import { AlertCircle, Calendar, Clock, Loader2, Target, TrendingUp } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function DashboardPage() {
    const { isAuthenticated, isLoading: authLoading } = useAuth()
    const { 
        plan, 
        stats, 
        isLoading: planLoading, 
        error, 
        getNutritionalTargets, 
        getWeekDates, 
        getNextMeals 
    } = useWeeklyPlan()
    const router = useRouter()

    // Redirigir si no está autenticado
    useEffect(() => {
        if (!authLoading && !isAuthenticated) {
            router.push('/auth/signin?callbackUrl=/dashboard')
        }
    }, [isAuthenticated, authLoading, router])

    // Mostrar loading mientras verifica autenticación
    if (authLoading) {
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
                    <p className="text-gray-600 mb-4">Necesitas iniciar sesión para acceder al dashboard</p>
                    <Button asChild>
                        <a href="/auth/signin">Iniciar Sesión</a>
                    </Button>
                </div>
            </div>
        )
    }

    // Mostrar loading del plan
    if (planLoading) {
        return (
            <div className="space-y-8">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                        <p className="text-gray-600">Cargando tu plan nutricional...</p>
                    </div>
                </div>
                <div className="flex items-center justify-center py-12">
                    <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
                    <span className="ml-2 text-gray-600">Generando tu plan nutricional...</span>
                </div>
            </div>
        )
    }

    // Mostrar error si existe
    if (error) {
        return (
            <div className="space-y-8">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                        <p className="text-gray-600">Error al cargar tu plan nutricional</p>
                    </div>
                </div>
                <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                    <div className="flex items-center">
                        <AlertCircle className="w-6 h-6 text-red-600 mr-3" />
                        <div>
                            <h3 className="text-lg font-medium text-red-800">Error</h3>
                            <p className="text-red-700">{error}</p>
                        </div>
                    </div>
                    <div className="mt-4">
                        <Button onClick={() => window.location.reload()}>
                            Reintentar
                        </Button>
                    </div>
                </div>
            </div>
        )
    }

    const nutritionalTargets = getNutritionalTargets()
    const weekDates = getWeekDates()
    const nextMeals = getNextMeals(3)

    // Función para obtener el nombre del tipo de comida en español
    const getMealTypeName = (mealType: string) => {
        switch (mealType) {
            case 'breakfast': return 'Desayuno'
            case 'lunch': return 'Almuerzo'
            case 'dinner': return 'Cena'
            default: return mealType
        }
    }

    // Función para obtener el color del tipo de comida
    const getMealTypeColor = (mealType: string) => {
        switch (mealType) {
            case 'breakfast': return 'bg-yellow-100 text-yellow-800'
            case 'lunch': return 'bg-green-100 text-green-800'
            case 'dinner': return 'bg-blue-100 text-blue-800'
            default: return 'bg-gray-100 text-gray-800'
        }
    }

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
                            <Target className="w-6 h-6 text-blue-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Calorías Objetivo</p>
                            <p className="text-2xl font-bold text-gray-900">
                                {nutritionalTargets?.calories || '--'}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                    <div className="flex items-center">
                        <div className="p-2 bg-green-100 rounded-lg">
                            <TrendingUp className="w-6 h-6 text-green-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Recetas Generadas</p>
                            <p className="text-2xl font-bold text-gray-900">
                                {stats?.totalRecipes || 0}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                    <div className="flex items-center">
                        <div className="p-2 bg-purple-100 rounded-lg">
                            <Calendar className="w-6 h-6 text-purple-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Semanas Activas</p>
                            <p className="text-2xl font-bold text-gray-900">
                                {stats?.totalWeeks || 0}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                    <div className="flex items-center">
                        <div className="p-2 bg-orange-100 rounded-lg">
                            <Clock className="w-6 h-6 text-orange-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Días Activo</p>
                            <p className="text-2xl font-bold text-gray-900">
                                {stats?.activeDays || 0}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Current Plan */}
            {plan ? (
                <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                    <div className="p-6 border-b border-gray-200">
                        <h2 className="text-xl font-semibold text-gray-900">Tu Plan de Esta Semana</h2>
                        <p className="text-gray-600">
                            Plan generado el {new Date(plan.weekStartDate).toLocaleDateString('es-ES', { 
                                day: 'numeric', 
                                month: 'long',
                                year: 'numeric'
                            })}
                        </p>
                    </div>
                    <div className="p-6">
                        <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
                            {weekDates.map((day) => {
                                const dayMeals = plan.meals.filter(meal => meal.dayIndex === day.dayIndex)
                                // Ordenar comidas: breakfast (0), lunch (1), dinner (2)
                                const sortedMeals = dayMeals.sort((a, b) => {
                                    const order = { breakfast: 0, lunch: 1, dinner: 2 }
                                    return order[a.mealType as keyof typeof order] - order[b.mealType as keyof typeof order]
                                })
                                
                                return (
                                    <div key={`day-${day.dayIndex}`} className="text-center">
                                        <div className="text-sm font-medium text-gray-900 mb-2">{day.dayName}</div>
                                        <div className="bg-blue-50 rounded-lg p-3">
                                            {sortedMeals.map((meal, mealIndex) => (
                                                <div key={`${day.dayIndex}-${meal.mealType}-${mealIndex}`} className="mb-2">
                                                    <div className={`text-xs px-2 py-1 rounded-full mb-1 inline-block ${getMealTypeColor(meal.mealType)}`}>
                                                        {getMealTypeName(meal.mealType)}
                                                    </div>
                                                    <div className="text-xs font-medium text-gray-900">
                                                        {meal.recipeName || 'Receta'}
                                                    </div>
                                                    <div className="text-xs text-gray-500">
                                                        {meal.protein}g P • {meal.carbs}g C • {meal.fat}g F
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                    <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-sm text-gray-600">
                                    Calorías totales: <span className="font-medium text-gray-900">
                                        {plan.totalCalories?.toLocaleString() || '--'}
                                    </span>
                                </p>
                                <p className="text-sm text-gray-600">
                                    Proteínas: <span className="font-medium text-gray-900">
                                        {plan.totalProtein?.toFixed(1) || '--'}g
                                    </span>
                                </p>
                            </div>
                            <Link href="/plan">
                                <Button variant="outline">Ver Plan Completo</Button>
                            </Link>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                    <div className="p-6 text-center">
                        <div className="mb-4">
                            <Calendar className="w-16 h-16 text-gray-400 mx-auto" />
                        </div>
                        <h2 className="text-xl font-semibold text-gray-900 mb-2">No tienes un plan activo</h2>
                        <p className="text-gray-600 mb-6">
                            Genera tu primer plan nutricional personalizado para comenzar
                        </p>
                        <Button onClick={async () => {
                            try {
                                const response = await fetch('/api/plan/generate', { method: 'POST' })
                                if (response.ok) {
                                    window.location.reload()
                                }
                            } catch (error) {
                                console.error('Error generando plan:', error)
                            }
                        }}>
                            Generar Plan
                        </Button>
                    </div>
                </div>
            )}

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Acciones Rápidas</h3>
                    <div className="space-y-3">
                        <Link href="/plan">
                            <Button variant="outline" className="w-full justify-start">
                                <Calendar className="w-5 h-5 mr-2" />
                                Ver Plan Completo
                            </Button>
                        </Link>
                        <Link href="/shopping-list">
                            <Button variant="outline" className="w-full justify-start">
                                <TrendingUp className="w-5 h-5 mr-2" />
                                Ver Lista de Compra
                            </Button>
                        </Link>
                        <Link href="/recipes">
                            <Button variant="outline" className="w-full justify-start">
                                <Clock className="w-5 h-5 mr-2" />
                                Explorar Recetas
                            </Button>
                        </Link>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Próximas Comidas</h3>
                    <div className="space-y-4">
                        {nextMeals.length > 0 ? (
                            nextMeals.map((meal, index) => (
                                <div key={`next-meal-${meal.id}-${index}`} className={`flex items-center justify-between p-3 rounded-lg ${
                                    meal.dayOffset === 0 ? 'bg-blue-50' : 'bg-green-50'
                                }`}>
                                    <div>
                                        <p className="font-medium text-gray-900">
                                            {meal.mealTime}
                                            {meal.dayOffset === 1 && <span className="text-xs text-gray-500 ml-2">(mañana)</span>}
                                        </p>
                                        <p className="text-sm text-gray-600">{meal.recipeName || 'Receta'}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-medium text-gray-900">
                                            {((meal.protein || 0) * 4 + (meal.carbs || 0) * 4 + (meal.fat || 0) * 9).toLocaleString()} cal
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            {meal.totalTimeMinutes || '--'} min
                                        </p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-4 text-gray-500">
                                <p>No hay comidas próximas</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
} 