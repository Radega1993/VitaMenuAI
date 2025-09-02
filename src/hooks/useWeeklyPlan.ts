'use client'

import { useSession } from 'next-auth/react'
import { useEffect, useState } from 'react'

interface WeeklyPlan {
  id: string
  weekStartDate: string
  status: string
  version: string
  locale: string
  timezone: string
  servingsDefault: number
  mealsPerDay: string[]
  constraintsSummary: any
  nutritionTarget: any
  totalCalories: number
  totalProtein: number
  totalCarbs: number
  totalFat: number
  meals: Meal[]
  shoppingList?: ShoppingList
}

interface Meal {
  id: string
  dayIndex: number
  mealType: string
  servings: number
  recipeName: string
  recipeDescription?: string
  cookTimeMinutes?: number
  totalTimeMinutes?: number
  difficulty?: string
  protein: number
  carbs: number
  fat: number
  fiber?: number
  ingredients?: any[]
  instructions?: string[]
}

interface ShoppingList {
  id: string
  items: any
  totalItems: number
  estimatedCost: number
}

interface UserStats {
  totalRecipes: number
  totalWeeks: number
  activeDays: number
  currentPlan: WeeklyPlan | null
}

export function useWeeklyPlan() {
  const { data: session, status } = useSession()
  const [plan, setPlan] = useState<WeeklyPlan | null>(null)
  const [stats, setStats] = useState<UserStats | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Cargar plan al montar el componente
  useEffect(() => {
    if (status === 'authenticated' && session?.user) {
      loadPlan()
      loadStats()
    } else if (status === 'unauthenticated') {
      setIsLoading(false)
    }
  }, [status, session])

  const loadPlan = async () => {
    try {
      setIsLoading(true)
      setError(null)
      
      const response = await fetch('/api/plan/current')
      if (!response.ok) {
        throw new Error('Error al cargar el plan')
      }
      
      const data = await response.json()
      setPlan(data.plan)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido')
      console.error('Error cargando plan:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const loadStats = async () => {
    try {
      const response = await fetch('/api/plan/stats')
      if (response.ok) {
        const data = await response.json()
        setStats(data.stats)
      }
    } catch (err) {
      console.error('Error cargando estadísticas:', err)
    }
  }

  const regeneratePlan = async () => {
    try {
      setIsLoading(true)
      setError(null)
      
      const response = await fetch('/api/plan/regenerate', {
        method: 'POST'
      })
      
      if (!response.ok) {
        throw new Error('Error al regenerar el plan')
      }
      
      const data = await response.json()
      setPlan(data.plan)
      
      // Recargar estadísticas
      await loadStats()
      
      return data.plan
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido')
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  const getMealsForDay = (dayIndex: number): Meal[] => {
    if (!plan) return []
    return plan.meals.filter(meal => meal.dayIndex === dayIndex)
  }

  const getMealByType = (dayIndex: number, mealType: string): Meal | undefined => {
    if (!plan) return undefined
    return plan.meals.find(meal => meal.dayIndex === dayIndex && meal.mealType === mealType)
  }

  const getNutritionalTotals = () => {
    if (!plan) return null
    
    return {
      calories: plan.totalCalories,
      protein: plan.totalProtein,
      carbs: plan.totalCarbs,
      fat: plan.totalFat
    }
  }

  const getNutritionalTargets = () => {
    if (!plan) return null
    
    // Calcular calorías objetivo diarias basándose en el total semanal
    const dailyCalories = plan.totalCalories ? Math.round(plan.totalCalories / 7) : null
    const dailyProtein = plan.totalProtein ? Math.round(plan.totalProtein / 7) : null
    const dailyCarbs = plan.totalCarbs ? Math.round(plan.totalCarbs / 7) : null
    const dailyFat = plan.totalFat ? Math.round(plan.totalFat / 7) : null
    
    return {
      calories: dailyCalories,
      protein: dailyProtein,
      carbs: dailyCarbs,
      fat: dailyFat
    }
  }

  const getConstraintsSummary = () => {
    if (!plan?.constraintsSummary) return null
    return plan.constraintsSummary
  }

  const getShoppingList = () => {
    if (!plan?.shoppingList) return null
    return plan.shoppingList
  }

  const getWeekDates = () => {
    if (!plan) return []
    
    const startDate = new Date(plan.weekStartDate)
    const dates = []
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(startDate)
      date.setDate(startDate.getDate() + i)
      dates.push({
        dayIndex: i,
        date: date.toISOString().split('T')[0],
        dayName: date.toLocaleDateString('es-ES', { weekday: 'short' }),
        fullDayName: date.toLocaleDateString('es-ES', { weekday: 'long' })
      })
    }
    
    return dates
  }

  const getNextMeals = (count: number = 3) => {
    if (!plan) return []
    
    // Usar UTC para evitar problemas de zona horaria
    const now = new Date()
    const today = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()))
    const weekStart = new Date(plan.weekStartDate)
    
    // Calcular días desde el inicio de la semana (0 = lunes, 1 = martes, etc.)
    const daysSinceStart = Math.floor((today.getTime() - weekStart.getTime()) / (1000 * 60 * 60 * 24))
    
    console.log(`🔍 Debug próximas comidas:`, {
      now: now.toISOString(),
      today: today.toISOString(),
      weekStart: weekStart.toISOString(),
      daysSinceStart,
      currentDay: today.toLocaleDateString('es-ES', { weekday: 'long' }),
      currentDate: today.toLocaleDateString('es-ES')
    })
    
    if (daysSinceStart < 0 || daysSinceStart >= 7) return []
    
    const nextMeals = []
    
    // Obtener comidas del día actual
    const todayMeals = getMealsForDay(daysSinceStart)
    
    // Ordenar comidas por tipo: breakfast, lunch, dinner
    const sortedTodayMeals = todayMeals.sort((a, b) => {
      const order = { breakfast: 0, lunch: 1, dinner: 2 }
      return order[a.mealType as keyof typeof order] - order[b.mealType as keyof typeof order]
    })
    
    // Agregar comidas restantes del día actual
    const currentHour = now.getUTCHours()
    for (const meal of sortedTodayMeals) {
      let shouldAdd = false
      
      if (meal.mealType === 'breakfast' && currentHour < 10) {
        shouldAdd = true
      } else if (meal.mealType === 'lunch' && currentHour < 14) {
        shouldAdd = true
      } else if (meal.mealType === 'dinner' && currentHour < 20) {
        shouldAdd = true
      }
      
      if (shouldAdd) {
        nextMeals.push({ 
          ...meal, 
          dayOffset: 0, 
          mealTime: getMealTypeName(meal.mealType)
        })
      }
    }
    
    // Agregar comidas del día siguiente si es necesario
    if (nextMeals.length < count && daysSinceStart < 6) {
      const tomorrowMeals = getMealsForDay(daysSinceStart + 1)
      const sortedTomorrowMeals = tomorrowMeals.sort((a, b) => {
        const order = { breakfast: 0, lunch: 1, dinner: 2 }
        return order[a.mealType as keyof typeof order] - order[b.mealType as keyof typeof order]
      })
      
      for (const meal of sortedTomorrowMeals) {
        if (nextMeals.length >= count) break
        
        nextMeals.push({ 
          ...meal, 
          dayOffset: 1, 
          mealTime: getMealTypeName(meal.mealType)
        })
      }
    }
    
    console.log(`🍽️ Próximas comidas encontradas:`, nextMeals.map(m => ({
      name: m.recipeName,
      mealTime: m.mealTime,
      dayOffset: m.dayOffset,
      dayIndex: daysSinceStart
    })))
    
    return nextMeals.slice(0, count)
  }
  
  // Función auxiliar para obtener nombre del tipo de comida
  const getMealTypeName = (mealType: string) => {
    switch (mealType) {
      case 'breakfast': return 'Desayuno'
      case 'lunch': return 'Almuerzo'
      case 'dinner': return 'Cena'
      default: return mealType
    }
  }

  return {
    plan,
    stats,
    isLoading,
    error,
    loadPlan,
    regeneratePlan,
    getMealsForDay,
    getMealByType,
    getNutritionalTotals,
    getNutritionalTargets,
    getConstraintsSummary,
    getShoppingList,
    getWeekDates,
    getNextMeals,
    isAuthenticated: status === 'authenticated'
  }
} 