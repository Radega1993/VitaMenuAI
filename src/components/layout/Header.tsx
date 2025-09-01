'use client'

import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/useAuth'
import { LogOut, Menu, User } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export function Header() {
    const { user, isAuthenticated, logout, isLoading } = useAuth()
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    return (
        <header className="bg-white shadow-sm border-b">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo - Lleva al dashboard si está logueado, a la página principal si no */}
                    <div className="flex items-center">
                        <Link 
                            href={isAuthenticated ? '/dashboard' : '/'} 
                            className="flex items-center space-x-2 text-gray-900 hover:text-blue-600 transition-colors"
                        >
                            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-sm">V</span>
                            </div>
                            <span className="text-xl font-bold">VitaMenuAI</span>
                        </Link>
                    </div>

                    {/* Navegación de escritorio */}
                    <nav className="hidden md:flex items-center space-x-8">
                        {isAuthenticated ? (
                            <>
                                <Link href="/dashboard" className="text-gray-600 hover:text-gray-900 transition-colors">
                                    Dashboard
                                </Link>
                                <Link href="/plan" className="text-gray-600 hover:text-gray-900 transition-colors">
                                    Plan
                                </Link>
                                <Link href="/recipes" className="text-gray-600 hover:text-gray-900 transition-colors">
                                    Recetas
                                </Link>
                                <Link href="/shopping-list" className="text-gray-600 hover:text-gray-900 transition-colors">
                                    Lista de Compra
                                </Link>
                                <Link href="/settings" className="text-gray-600 hover:text-gray-900 transition-colors">
                                    Configuración
                                </Link>
                            </>
                        ) : (
                            <>
                                <Link href="/" className="text-gray-600 hover:text-gray-900 transition-colors">
                                    Inicio
                                </Link>
                                <Link href="/auth/signin" className="text-gray-600 hover:text-gray-900 transition-colors">
                                    Iniciar Sesión
                                </Link>
                            </>
                        )}
                    </nav>

                    {/* Acciones del usuario */}
                    <div className="hidden md:flex items-center space-x-4">
                        {isAuthenticated ? (
                            <div className="flex items-center space-x-4">
                                <div className="flex items-center space-x-2">
                                    <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                                        <User className="h-4 w-4 text-gray-600" />
                                    </div>
                                    <span className="text-sm text-gray-700">{user?.name || user?.email}</span>
                                </div>
                                <Button 
                                    onClick={async () => {
                                        try {
                                            await logout()
                                        } catch (error) {
                                            console.error('Error en logout:', error)
                                            // Forzar redirección en caso de error
                                            window.location.href = '/'
                                        }
                                    }} 
                                    variant="outline" 
                                    size="sm"
                                >
                                    <LogOut className="h-4 w-4 mr-2" />
                                    Cerrar Sesión
                                </Button>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-4">
                                <Link href="/auth/signin">
                                    <Button variant="outline" size="sm">
                                        Iniciar Sesión
                                    </Button>
                                </Link>
                                <Link href="/auth/signup">
                                    <Button size="sm">
                                        Registrarse
                                    </Button>
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Menú móvil */}
                    <div className="md:hidden">
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            <Menu className="h-5 w-5" />
                        </Button>
                    </div>
                </div>

                {/* Menú móvil desplegable */}
                {isMobileMenuOpen && (
                    <div className="md:hidden py-4 border-t">
                        <div className="space-y-2">
                            {isAuthenticated ? (
                                <>
                                    <Link href="/dashboard" className="block px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md">
                                        Dashboard
                                    </Link>
                                    <Link href="/plan" className="block px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md">
                                        Plan
                                    </Link>
                                    <Link href="/recipes" className="block px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md">
                                        Recetas
                                    </Link>
                                    <Link href="/shopping-list" className="block px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md">
                                        Lista de Compra
                                    </Link>
                                    <Link href="/settings" className="block px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md">
                                        Configuración
                                    </Link>
                                    <div className="border-t pt-2 mt-2">
                                        <div className="px-4 py-2 text-sm text-gray-700">
                                            {user?.name || user?.email}
                                        </div>
                                        <Button 
                                            onClick={async () => {
                                                try {
                                                    await logout()
                                                } catch (error) {
                                                    console.error('Error en logout:', error)
                                                    // Forzar redirección en caso de error
                                                    window.location.href = '/'
                                                }
                                            }} 
                                            variant="outline" 
                                            size="sm" 
                                            className="w-full mx-4"
                                        >
                                            <LogOut className="h-4 w-4 mr-2" />
                                            Cerrar Sesión
                                        </Button>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <Link href="/" className="block px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md">
                                        Inicio
                                    </Link>
                                    <Link href="/auth/signin" className="block px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md">
                                        Iniciar Sesión
                                    </Link>
                                    <Link href="/auth/signup" className="block px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md">
                                        Registrarse
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </header>
    )
} 