'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/hooks/useAuth'
import { useWeeklyPlan } from '@/hooks/useWeeklyPlan'
import { Calendar, Clock, Loader2, Target, TrendingUp } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function PlanPage() {
    const { isAuthenticated, isLoading } = useAuth()
    const { plan, isLoading: planLoading, error } = useWeeklyPlan()
    const router = useRouter()

    // Redirigir si no está autenticado
    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            router.push('/auth/signin?callbackUrl=/plan')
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
                    <p className="text-gray-600 mb-4">Necesitas iniciar sesión para acceder al plan</p>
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
                    <p>Generando tu plan nutricional personalizado...</p>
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
                    <p className="text-gray-600 mb-4">No se pudo cargar tu plan nutricional</p>
                    <Button onClick={() => window.location.reload()}>
                        Reintentar
                    </Button>
                </div>
            </div>
        )
    }

    // Si no hay plan, mostrar mensaje
    if (!plan) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold mb-4">No hay plan disponible</h1>
                    <p className="text-gray-600 mb-4">Tu plan nutricional se está generando</p>
                    <Button onClick={() => window.location.reload()}>
                        Actualizar
                    </Button>
                </div>
            </div>
        )
    }

    // Función para obtener el nombre del día
    const getDayName = (date: string) => {
        const dayNames = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']
        const dayIndex = new Date(date).getDay()
        return dayNames[dayIndex]
    }

    // Función para obtener el nombre del tipo de comida
    const getMealTypeName = (mealType: string) => {
        const mealTypes: { [key: string]: string } = {
            'breakfast': 'Desayuno',
            'lunch': 'Almuerzo',
            'dinner': 'Cena',
            'snack': 'Snack'
        }
        return mealTypes[mealType] || mealType
    }

    // Función para obtener el color del tipo de comida
    const getMealTypeColor = (mealType: string) => {
        const mealColors: { [key: string]: string } = {
            'breakfast': 'bg-yellow-100 text-yellow-800',
            'lunch': 'bg-blue-100 text-blue-800',
            'dinner': 'bg-purple-100 text-purple-800',
            'snack': 'bg-green-100 text-green-800'
        }
        return mealColors[mealType] || 'bg-gray-100 text-gray-800'
    }

    // Agrupar comidas por día
    const mealsByDay = plan.meals.reduce((acc: any, meal: any) => {
        const dayIndex = meal.dayIndex
        if (!acc[dayIndex]) {
            acc[dayIndex] = []
        }
        acc[dayIndex].push(meal)
        return acc
    }, {})

    // Calcular totales nutricionales
    const totalCalories = plan.meals.reduce((sum: number, meal: any) => sum + (meal.calories || 0), 0)
    const totalProtein = plan.meals.reduce((sum: number, meal: any) => sum + (meal.protein || 0), 0)
    const totalCarbs = plan.meals.reduce((sum: number, meal: any) => sum + (meal.carbs || 0), 0)
    const totalFat = plan.meals.reduce((sum: number, meal: any) => sum + (meal.fat || 0), 0)

    // Calcular promedios diarios
    const daysCount = Object.keys(mealsByDay).length
    const avgCalories = daysCount > 0 ? Math.round(totalCalories / daysCount) : 0
    const avgProtein = daysCount > 0 ? Math.round(totalProtein / daysCount) : 0
    const avgCarbs = daysCount > 0 ? Math.round(totalCarbs / daysCount) : 0
    const avgFat = daysCount > 0 ? Math.round(totalFat / daysCount) : 0

    return (
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Plan Nutricional Semanal</h1>
                <p className="text-gray-600">Tu plan personalizado para una alimentación saludable</p>
            </div>

            {/* Resumen de macros */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Calorías Promedio</CardTitle>
                        <Target className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{avgCalories}</div>
                        <p className="text-xs text-muted-foreground">kcal por día</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Proteínas</CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{avgProtein}g</div>
                        <p className="text-xs text-muted-foreground">por día</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Carbohidratos</CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{avgCarbs}g</div>
                        <p className="text-xs text-muted-foreground">por día</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Grasas</CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{avgFat}g</div>
                        <p className="text-xs text-muted-foreground">por día</p>
                    </CardContent>
                </Card>
            </div>

            {/* Plan semanal */}
            <div className="space-y-6">
                {Object.entries(mealsByDay).map(([dayIndex, meals]: [string, any]) => {
                    const firstMeal = meals[0]
                    const dayDate = new Date(plan.weekStartDate)
                    dayDate.setDate(dayDate.getDate() + parseInt(dayIndex))
                    
                    return (
                        <Card key={dayIndex}>
                            <CardHeader>
                                <CardTitle className="flex items-center">
                                    <Calendar className="h-5 w-5 mr-2" />
                                    {getDayName(dayDate.toISOString())} - {dayDate.toLocaleDateString('es-ES', { 
                                        day: 'numeric', 
                                        month: 'long' 
                                    })}
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {meals.map((meal: any, mealIndex: number) => (
                                        <div key={meal.id || mealIndex} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                            <div className="flex items-center space-x-4">
                                                <div className="flex items-center space-x-2">
                                                    <Clock className="h-4 w-4 text-gray-500" />
                                                    <span className={`text-sm font-medium px-2 py-1 rounded ${getMealTypeColor(meal.mealType)}`}>
                                                        {getMealTypeName(meal.mealType)}
                                                    </span>
                                                </div>
                                                <div className="text-sm text-gray-600">{meal.recipeName || 'Receta personalizada'}</div>
                                            </div>
                                            <div className="flex space-x-4 text-sm">
                                                <span className="text-blue-600">{meal.calories || 0} kcal</span>
                                                <span className="text-green-600">P: {meal.protein || 0}g</span>
                                                <span className="text-orange-600">C: {meal.carbs || 0}g</span>
                                                <span className="text-red-600">G: {meal.fat || 0}g</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    )
                })}
            </div>

            {/* Acciones */}
            <div className="mt-8 flex justify-center space-x-4">
                <Button variant="outline">
                    Descargar Plan
                </Button>
                <Button onClick={() => window.location.reload()}>
                    Actualizar Plan
                </Button>
            </div>
        </div>
    )
} 