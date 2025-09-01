'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/hooks/useAuth'
import { Calendar, Clock, Target, TrendingUp } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function PlanPage() {
    const { isAuthenticated, isLoading } = useAuth()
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

    // Datos hardcodeados para el MVP
    const planSemanal = [
        {
            dia: 'Lunes',
            fecha: '2024-01-15',
            comidas: [
                { tipo: 'Desayuno', nombre: 'Avena con frutas y nueces', calorias: 320, proteinas: 12, carbohidratos: 45, grasas: 15 },
                { tipo: 'Almuerzo', nombre: 'Ensalada de quinoa y pollo', calorias: 450, proteinas: 28, carbohidratos: 35, grasas: 18 },
                { tipo: 'Cena', nombre: 'Salmón al horno con verduras', calorias: 380, proteinas: 32, carbohidratos: 25, grasas: 22 }
            ]
        },
        {
            dia: 'Martes',
            fecha: '2024-01-16',
            comidas: [
                { tipo: 'Desayuno', nombre: 'Yogur griego con granola', calorias: 280, proteinas: 18, carbohidratos: 30, grasas: 12 },
                { tipo: 'Almuerzo', nombre: 'Sopa de lentejas con pan integral', calorias: 420, proteinas: 22, carbohidratos: 55, grasas: 14 },
                { tipo: 'Cena', nombre: 'Pechuga de pollo a la plancha', calorias: 350, proteinas: 35, carbohidratos: 20, grasas: 16 }
            ]
        },
        {
            dia: 'Miércoles',
            fecha: '2024-01-17',
            comidas: [
                { tipo: 'Desayuno', nombre: 'Tostadas de aguacate y huevo', calorias: 310, proteinas: 15, carbohidratos: 28, grasas: 18 },
                { tipo: 'Almuerzo', nombre: 'Pasta integral con salsa de tomate', calorias: 480, proteinas: 18, carbohidratos: 65, grasas: 16 },
                { tipo: 'Cena', nombre: 'Atún a la plancha con arroz', calorias: 390, proteinas: 38, carbohidratos: 35, grasas: 18 }
            ]
        }
    ]

    const macrosObjetivo = {
        calorias: 2100,
        proteinas: 120,
        carbohidratos: 200,
        grasas: 70
    }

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
                        <CardTitle className="text-sm font-medium">Calorías Objetivo</CardTitle>
                        <Target className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{macrosObjetivo.calorias}</div>
                        <p className="text-xs text-muted-foreground">kcal diarias</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Proteínas</CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{macrosObjetivo.proteinas}g</div>
                        <p className="text-xs text-muted-foreground">por día</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Carbohidratos</CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{macrosObjetivo.carbohidratos}g</div>
                        <p className="text-xs text-muted-foreground">por día</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Grasas</CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{macrosObjetivo.grasas}g</div>
                        <p className="text-xs text-muted-foreground">por día</p>
                    </CardContent>
                </Card>
            </div>

            {/* Plan semanal */}
            <div className="space-y-6">
                {planSemanal.map((dia, index) => (
                    <Card key={index}>
                        <CardHeader>
                            <CardTitle className="flex items-center">
                                <Calendar className="h-5 w-5 mr-2" />
                                {dia.dia} - {new Date(dia.fecha).toLocaleDateString('es-ES', { 
                                    day: 'numeric', 
                                    month: 'long' 
                                })}
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {dia.comidas.map((comida, comidaIndex) => (
                                    <div key={comidaIndex} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                        <div className="flex items-center space-x-4">
                                            <div className="flex items-center space-x-2">
                                                <Clock className="h-4 w-4 text-gray-500" />
                                                <span className="text-sm font-medium text-gray-900">{comida.tipo}</span>
                                            </div>
                                            <div className="text-sm text-gray-600">{comida.nombre}</div>
                                        </div>
                                        <div className="flex space-x-4 text-sm">
                                            <span className="text-blue-600">{comida.calorias} kcal</span>
                                            <span className="text-green-600">P: {comida.proteinas}g</span>
                                            <span className="text-orange-600">C: {comida.carbohidratos}g</span>
                                            <span className="text-red-600">G: {comida.grasas}g</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Acciones */}
            <div className="mt-8 flex justify-center space-x-4">
                <Button variant="outline">
                    Descargar Plan
                </Button>
                <Button>
                    Generar Nuevo Plan
                </Button>
            </div>
        </div>
    )
} 