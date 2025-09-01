'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/hooks/useAuth'

export default function TestAuthPage() {
    const { user, isAuthenticated, isLoading, logout } = useAuth()

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p>Cargando...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-2xl mx-auto px-4">
                <Card>
                    <CardHeader>
                        <CardTitle>Prueba de Autenticación</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="p-4 bg-gray-100 rounded-lg">
                            <h3 className="font-semibold mb-2">Estado de Autenticación:</h3>
                            <p><strong>Autenticado:</strong> {isAuthenticated ? '✅ Sí' : '❌ No'}</p>
                            {isAuthenticated && user && (
                                <>
                                    <p><strong>ID:</strong> {user.id}</p>
                                    <p><strong>Nombre:</strong> {user.name || 'No especificado'}</p>
                                    <p><strong>Email:</strong> {user.email || 'No especificado'}</p>
                                </>
                            )}
                        </div>

                        {isAuthenticated ? (
                            <div className="space-y-2">
                                <p className="text-green-600 font-medium">
                                    ¡Usuario autenticado correctamente!
                                </p>
                                <Button onClick={logout} variant="outline">
                                    Cerrar Sesión
                                </Button>
                            </div>
                        ) : (
                            <div className="space-y-2">
                                <p className="text-red-600 font-medium">
                                    Usuario no autenticado
                                </p>
                                <div className="flex space-x-2">
                                    <Button asChild>
                                        <a href="/auth/signin">Iniciar Sesión</a>
                                    </Button>
                                    <Button asChild variant="outline">
                                        <a href="/auth/signup">Registrarse</a>
                                    </Button>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    )
} 