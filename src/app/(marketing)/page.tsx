import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function HomePage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
            {/* Header */}
            <header className="container mx-auto px-4 py-6">
                <nav className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-sm">V</span>
                        </div>
                        <span className="text-xl font-bold text-gray-900">VitaMenuAI</span>
                    </div>
                    <div className="flex items-center space-x-4">
                        <Link href="/auth/signin" className="text-gray-600 hover:text-gray-900">
                            Iniciar sesión
                        </Link>
                        <Link href="/auth/signup">
                            <Button>Registrarse</Button>
                        </Link>
                    </div>
                </nav>
            </header>

            {/* Hero Section */}
            <section className="container mx-auto px-4 py-20 text-center">
                <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                    Planes Nutricionales
                    <span className="text-blue-600 block">Personalizados con IA</span>
                </h1>
                <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                    Genera menús semanales adaptados a tus gustos, objetivos y necesidades.
                    Recibe recetas detalladas, lista de la compra organizada y todo lo que necesitas
                    para una alimentación saludable y deliciosa.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/auth/signup">
                        <Button size="lg" className="text-lg px-8 py-4">
                            Comenzar Gratis
                        </Button>
                    </Link>
                    <Link href="#features">
                        <Button variant="outline" size="lg" className="text-lg px-8 py-4">
                            Ver Características
                        </Button>
                    </Link>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="container mx-auto px-4 py-20">
                <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
                    ¿Por qué elegir VitaMenuAI?
                </h2>
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="text-center p-6">
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold mb-2">IA Inteligente</h3>
                        <p className="text-gray-600">
                            Nuestra IA analiza tus preferencias, objetivos y restricciones para crear
                            planes perfectamente adaptados a ti.
                        </p>
                    </div>
                    <div className="text-center p-6">
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold mb-2">Recetas Detalladas</h3>
                        <p className="text-gray-600">
                            Instrucciones paso a paso, tiempos de preparación, ingredientes exactos
                            y valores nutricionales completos.
                        </p>
                    </div>
                    <div className="text-center p-6">
                        <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold mb-2">Lista de Compra</h3>
                        <p className="text-gray-600">
                            Lista organizada por categorías, cantidades exactas y coste estimado.
                            Ahorra tiempo y dinero en tus compras.
                        </p>
                    </div>
                </div>
            </section>

            {/* How it works */}
            <section className="bg-white py-20">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
                        ¿Cómo funciona?
                    </h2>
                    <div className="grid md:grid-cols-4 gap-8">
                        <div className="text-center">
                            <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                                1
                            </div>
                            <h3 className="font-semibold mb-2">Completa tu perfil</h3>
                            <p className="text-gray-600 text-sm">
                                Cuéntanos sobre tus gustos, objetivos y restricciones
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                                2
                            </div>
                            <h3 className="font-semibold mb-2">Recibe tu plan</h3>
                            <p className="text-gray-600 text-sm">
                                Nuestra IA genera un menú semanal personalizado
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                                3
                            </div>
                            <h3 className="font-semibold mb-2">Compra ingredientes</h3>
                            <p className="text-gray-600 text-sm">
                                Usa la lista de compra organizada y optimizada
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                                4
                            </div>
                            <h3 className="font-semibold mb-2">¡Cocina y disfruta!</h3>
                            <p className="text-gray-600 text-sm">
                                Sigue las recetas y disfruta de comidas deliciosas
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="container mx-auto px-4 py-20 text-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    ¿Listo para transformar tu alimentación?
                </h2>
                <p className="text-xl text-gray-600 mb-8">
                    Únete a miles de personas que ya disfrutan de comidas saludables y deliciosas
                </p>
                <Link href="/auth/signup">
                    <Button size="lg" className="text-lg px-8 py-4">
                        Comenzar Gratis Ahora
                    </Button>
                </Link>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-4 gap-8">
                        <div>
                            <div className="flex items-center space-x-2 mb-4">
                                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                                    <span className="text-white font-bold text-sm">V</span>
                                </div>
                                <span className="text-xl font-bold">VitaMenuAI</span>
                            </div>
                            <p className="text-gray-400">
                                Transformando la forma en que planificas y disfrutas de tus comidas.
                            </p>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-4">Producto</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li><Link href="#" className="hover:text-white">Características</Link></li>
                                <li><Link href="#" className="hover:text-white">Precios</Link></li>
                                <li><Link href="#" className="hover:text-white">FAQ</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-4">Empresa</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li><Link href="#" className="hover:text-white">Sobre nosotros</Link></li>
                                <li><Link href="#" className="hover:text-white">Blog</Link></li>
                                <li><Link href="#" className="hover:text-white">Contacto</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-4">Legal</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li><Link href="#" className="hover:text-white">Privacidad</Link></li>
                                <li><Link href="#" className="hover:text-white">Términos</Link></li>
                                <li><Link href="#" className="hover:text-white">Cookies</Link></li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
                        <p>&copy; 2024 VitaMenuAI. Todos los derechos reservados.</p>
                    </div>
                </div>
            </footer>
        </div>
    )
} 