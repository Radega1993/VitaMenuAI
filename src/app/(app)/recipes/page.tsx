import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function RecipesPage() {
    const recipes = [
        {
            id: 1,
            name: 'Avena con Frutas y Nueces',
            category: 'Desayuno',
            time: '15 min',
            difficulty: 'Fácil',
            calories: 320,
            protein: 15,
            carbs: 45,
            fat: 12,
            image: '/api/placeholder/300/200',
            tags: ['Vegetariano', 'Sin gluten', 'Alto en fibra']
        },
        {
            id: 2,
            name: 'Ensalada César con Pollo',
            category: 'Almuerzo',
            time: '20 min',
            difficulty: 'Fácil',
            calories: 450,
            protein: 25,
            carbs: 55,
            fat: 18,
            image: '/api/placeholder/300/200',
            tags: ['Alto en proteína', 'Bajo en carbohidratos']
        },
        {
            id: 3,
            name: 'Salmón al Horno con Verduras',
            category: 'Cena',
            time: '25 min',
            difficulty: 'Intermedio',
            calories: 380,
            protein: 30,
            carbs: 35,
            fat: 15,
            image: '/api/placeholder/300/200',
            tags: ['Omega-3', 'Bajo en calorías']
        },
        {
            id: 4,
            name: 'Bowl de Quinoa con Aguacate',
            category: 'Almuerzo',
            time: '20 min',
            difficulty: 'Fácil',
            calories: 420,
            protein: 18,
            carbs: 60,
            fat: 16,
            image: '/api/placeholder/300/200',
            tags: ['Vegano', 'Sin gluten', 'Alto en proteína']
        },
        {
            id: 5,
            name: 'Smoothie Verde Energético',
            category: 'Desayuno',
            time: '10 min',
            difficulty: 'Fácil',
            calories: 280,
            protein: 12,
            carbs: 40,
            fat: 8,
            image: '/api/placeholder/300/200',
            tags: ['Vegano', 'Sin gluten', 'Antioxidantes']
        },
        {
            id: 6,
            name: 'Pasta Integral con Verduras',
            category: 'Cena',
            time: '30 min',
            difficulty: 'Intermedio',
            calories: 520,
            protein: 22,
            carbs: 75,
            fat: 14,
            image: '/api/placeholder/300/200',
            tags: ['Vegetariano', 'Alto en fibra']
        }
    ]

    const categories = ['Todos', 'Desayuno', 'Almuerzo', 'Cena', 'Snacks']
    const difficulties = ['Todos', 'Fácil', 'Intermedio', 'Difícil']
    const tags = ['Vegetariano', 'Vegano', 'Sin gluten', 'Alto en proteína', 'Bajo en calorías']

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Recetas</h1>
                    <p className="text-gray-600">Descubre deliciosas recetas para tu plan nutricional</p>
                </div>
                <div className="flex space-x-3">
                    <Button variant="outline">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.207A1 1 0 013 6.5V4z" />
                        </svg>
                        Filtros
                    </Button>
                    <Button>
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        Buscar Recetas
                    </Button>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="space-y-4">
                    <div>
                        <h3 className="text-sm font-medium text-gray-700 mb-2">Categoría</h3>
                        <div className="flex flex-wrap gap-2">
                            {categories.map((category) => (
                                <button
                                    key={category}
                                    className="px-3 py-1 text-sm border border-gray-300 rounded-full hover:bg-blue-50 hover:border-blue-300 transition-colors"
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-sm font-medium text-gray-700 mb-2">Dificultad</h3>
                        <div className="flex flex-wrap gap-2">
                            {difficulties.map((difficulty) => (
                                <button
                                    key={difficulty}
                                    className="px-3 py-1 text-sm border border-gray-300 rounded-full hover:bg-blue-50 hover:border-blue-300 transition-colors"
                                >
                                    {difficulty}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-sm font-medium text-gray-700 mb-2">Etiquetas</h3>
                        <div className="flex flex-wrap gap-2">
                            {tags.map((tag) => (
                                <button
                                    key={tag}
                                    className="px-3 py-1 text-sm border border-gray-300 rounded-full hover:bg-blue-50 hover:border-blue-300 transition-colors"
                                >
                                    {tag}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Recipes Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recipes.map((recipe) => (
                    <div key={recipe.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                        <div className="aspect-w-16 aspect-h-9 bg-gray-200">
                            <div className="w-full h-48 bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center">
                                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                            </div>
                        </div>

                        <div className="p-6">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
                                    {recipe.category}
                                </span>
                                <span className="text-sm text-gray-500">{recipe.time}</span>
                            </div>

                            <h3 className="text-lg font-semibold text-gray-900 mb-2">{recipe.name}</h3>

                            <div className="flex items-center space-x-4 mb-3">
                                <div className="flex items-center space-x-1">
                                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <span className="text-sm text-gray-600">{recipe.difficulty}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                    <span className="text-sm text-gray-600">{recipe.calories} cal</span>
                                </div>
                            </div>

                            <div className="flex items-center justify-between mb-4">
                                <div className="flex space-x-2">
                                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                                        P: {recipe.protein}g
                                    </span>
                                    <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                                        C: {recipe.carbs}g
                                    </span>
                                    <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">
                                        G: {recipe.fat}g
                                    </span>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-1 mb-4">
                                {recipe.tags.slice(0, 2).map((tag) => (
                                    <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                                        {tag}
                                    </span>
                                ))}
                                {recipe.tags.length > 2 && (
                                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                                        +{recipe.tags.length - 2}
                                    </span>
                                )}
                            </div>

                            <div className="flex space-x-2">
                                <Link href={`/recipes/${recipe.id}`} className="flex-1">
                                    <Button className="w-full" size="sm">
                                        Ver Receta
                                    </Button>
                                </Link>
                                <Button variant="outline" size="sm">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                    </svg>
                                </Button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Load More */}
            <div className="text-center">
                <Button variant="outline" size="lg">
                    Cargar más recetas
                </Button>
            </div>
        </div>
    )
} 