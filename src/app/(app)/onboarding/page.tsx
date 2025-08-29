'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

export default function OnboardingPage() {
    const [currentStep, setCurrentStep] = useState(1)
    const [formData, setFormData] = useState({
        // Datos personales
        firstName: '',
        lastName: '',
        email: '',
        birthdate: '',
        gender: '',
        height: '',
        weight: '',
        activityLevel: '',

        // Objetivos
        goal: '',
        targetWeight: '',
        timeline: '',

        // Preferencias dietéticas
        dietType: '',
        allergies: [],
        dislikes: [],

        // Preferencias de cocina
        cookingSkill: '',
        maxTimePerMeal: '',
        kitchenEquipment: [],

        // Logística
        mealsPerDay: '',
        householdSize: '',
        budget: ''
    })

    const handleInputChange = (field: string, value: any) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }))
    }

    const handleNext = () => {
        if (currentStep < 5) {
            setCurrentStep(currentStep + 1)
        }
    }

    const handlePrevious = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1)
        }
    }

    const handleSubmit = async () => {
        console.log('Enviando datos de onboarding:', formData)
        // TODO: Implementar envío de datos
    }

    const renderStep1 = () => (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Datos Personales</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Nombre
                        </label>
                        <input
                            type="text"
                            value={formData.firstName}
                            onChange={(e) => handleInputChange('firstName', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                            placeholder="Tu nombre"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Apellido
                        </label>
                        <input
                            type="text"
                            value={formData.lastName}
                            onChange={(e) => handleInputChange('lastName', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                            placeholder="Tu apellido"
                        />
                    </div>
                </div>

                <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Fecha de nacimiento
                    </label>
                    <input
                        type="date"
                        value={formData.birthdate}
                        onChange={(e) => handleInputChange('birthdate', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                </div>

                <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Género
                    </label>
                    <select
                        value={formData.gender}
                        onChange={(e) => handleInputChange('gender', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    >
                        <option value="">Seleccionar</option>
                        <option value="male">Masculino</option>
                        <option value="female">Femenino</option>
                        <option value="other">Otro</option>
                    </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Altura (cm)
                        </label>
                        <input
                            type="number"
                            value={formData.height}
                            onChange={(e) => handleInputChange('height', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                            placeholder="170"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Peso (kg)
                        </label>
                        <input
                            type="number"
                            value={formData.weight}
                            onChange={(e) => handleInputChange('weight', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                            placeholder="70"
                        />
                    </div>
                </div>

                <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nivel de actividad física
                    </label>
                    <select
                        value={formData.activityLevel}
                        onChange={(e) => handleInputChange('activityLevel', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    >
                        <option value="">Seleccionar</option>
                        <option value="sedentary">Sedentario (poco o nada de ejercicio)</option>
                        <option value="light">Ligero (1-3 días por semana)</option>
                        <option value="moderate">Moderado (3-5 días por semana)</option>
                        <option value="active">Activo (6-7 días por semana)</option>
                        <option value="very_active">Muy activo (ejercicio intenso diario)</option>
                    </select>
                </div>
            </div>
        </div>
    )

    const renderStep2 = () => (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Objetivos</h3>

                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        ¿Cuál es tu objetivo principal?
                    </label>
                    <select
                        value={formData.goal}
                        onChange={(e) => handleInputChange('goal', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    >
                        <option value="">Seleccionar</option>
                        <option value="lose_weight">Perder peso</option>
                        <option value="maintain_weight">Mantener peso</option>
                        <option value="gain_weight">Ganar peso/músculo</option>
                        <option value="improve_health">Mejorar salud general</option>
                        <option value="increase_energy">Aumentar energía</option>
                    </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Peso objetivo (kg)
                        </label>
                        <input
                            type="number"
                            value={formData.targetWeight}
                            onChange={(e) => handleInputChange('targetWeight', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                            placeholder="65"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Tiempo objetivo
                        </label>
                        <select
                            value={formData.timeline}
                            onChange={(e) => handleInputChange('timeline', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        >
                            <option value="">Seleccionar</option>
                            <option value="1_month">1 mes</option>
                            <option value="3_months">3 meses</option>
                            <option value="6_months">6 meses</option>
                            <option value="1_year">1 año</option>
                        </select>
                    </div>
                </div>
            </div>
        </div>
    )

    const renderStep3 = () => (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Preferencias Dietéticas</h3>

                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Tipo de dieta
                    </label>
                    <select
                        value={formData.dietType}
                        onChange={(e) => handleInputChange('dietType', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    >
                        <option value="">Seleccionar</option>
                        <option value="omnivore">Omnívora (sin restricciones)</option>
                        <option value="vegetarian">Vegetariana</option>
                        <option value="vegan">Vegana</option>
                        <option value="pescatarian">Pescetariana</option>
                        <option value="keto">Cetogénica (Keto)</option>
                        <option value="paleo">Paleo</option>
                        <option value="mediterranean">Mediterránea</option>
                        <option value="low_carb">Baja en carbohidratos</option>
                        <option value="low_fat">Baja en grasas</option>
                    </select>
                </div>

                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Alergias e intolerancias
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                        {['Gluten', 'Lactosa', 'Huevos', 'Frutos secos', 'Mariscos', 'Soya'].map((allergy) => (
                            <label key={allergy} className="flex items-center">
                                <input
                                    type="checkbox"
                                    className="mr-2"
                                    onChange={(e) => {
                                        const current = formData.allergies as string[]
                                        if (e.target.checked) {
                                            handleInputChange('allergies', [...current, allergy])
                                        } else {
                                            handleInputChange('allergies', current.filter(a => a !== allergy))
                                        }
                                    }}
                                />
                                <span className="text-sm text-gray-700">{allergy}</span>
                            </label>
                        ))}
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Alimentos que no te gustan
                    </label>
                    <textarea
                        value={formData.dislikes.join(', ')}
                        onChange={(e) => handleInputChange('dislikes', e.target.value.split(', ').filter(item => item.trim()))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        rows={3}
                        placeholder="Ej: brócoli, pescado, etc. (separados por comas)"
                    />
                </div>
            </div>
        </div>
    )

    const renderStep4 = () => (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Preferencias de Cocina</h3>

                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nivel de habilidad culinaria
                    </label>
                    <select
                        value={formData.cookingSkill}
                        onChange={(e) => handleInputChange('cookingSkill', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    >
                        <option value="">Seleccionar</option>
                        <option value="beginner">Principiante</option>
                        <option value="intermediate">Intermedio</option>
                        <option value="advanced">Avanzado</option>
                        <option value="expert">Experto</option>
                    </select>
                </div>

                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Tiempo máximo por comida (minutos)
                    </label>
                    <select
                        value={formData.maxTimePerMeal}
                        onChange={(e) => handleInputChange('maxTimePerMeal', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    >
                        <option value="">Seleccionar</option>
                        <option value="15">15 minutos</option>
                        <option value="30">30 minutos</option>
                        <option value="45">45 minutos</option>
                        <option value="60">1 hora</option>
                        <option value="90">1.5 horas</option>
                        <option value="120">2 horas o más</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Equipamiento disponible
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                        {['Horno', 'Microondas', 'Licuadora', 'Procesador', 'Olla de presión', 'Freidora de aire'].map((equipment) => (
                            <label key={equipment} className="flex items-center">
                                <input
                                    type="checkbox"
                                    className="mr-2"
                                    onChange={(e) => {
                                        const current = formData.kitchenEquipment as string[]
                                        if (e.target.checked) {
                                            handleInputChange('kitchenEquipment', [...current, equipment])
                                        } else {
                                            handleInputChange('kitchenEquipment', current.filter(eq => eq !== equipment))
                                        }
                                    }}
                                />
                                <span className="text-sm text-gray-700">{equipment}</span>
                            </label>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )

    const renderStep5 = () => (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Logística</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Comidas por día
                        </label>
                        <select
                            value={formData.mealsPerDay}
                            onChange={(e) => handleInputChange('mealsPerDay', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        >
                            <option value="">Seleccionar</option>
                            <option value="3">3 comidas</option>
                            <option value="4">4 comidas</option>
                            <option value="5">5 comidas</option>
                            <option value="6">6 comidas</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Tamaño del hogar
                        </label>
                        <select
                            value={formData.householdSize}
                            onChange={(e) => handleInputChange('householdSize', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        >
                            <option value="">Seleccionar</option>
                            <option value="1">1 persona</option>
                            <option value="2">2 personas</option>
                            <option value="3">3 personas</option>
                            <option value="4">4 personas</option>
                            <option value="5+">5+ personas</option>
                        </select>
                    </div>
                </div>

                <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Presupuesto semanal para comida
                    </label>
                    <select
                        value={formData.budget}
                        onChange={(e) => handleInputChange('budget', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    >
                        <option value="">Seleccionar</option>
                        <option value="low">Económico (€30-50)</option>
                        <option value="medium">Medio (€50-80)</option>
                        <option value="high">Alto (€80-120)</option>
                        <option value="premium">Premium (€120+)</option>
                    </select>
                </div>
            </div>
        </div>
    )

    const renderCurrentStep = () => {
        switch (currentStep) {
            case 1: return renderStep1()
            case 2: return renderStep2()
            case 3: return renderStep3()
            case 4: return renderStep4()
            case 5: return renderStep5()
            default: return renderStep1()
        }
    }

    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Completa tu Perfil</h1>
                <p className="text-gray-600">Ayúdanos a crear un plan nutricional perfecto para ti</p>
            </div>

            {/* Progress Bar */}
            <div className="mb-8">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Paso {currentStep} de 5</span>
                    <span className="text-sm text-gray-500">{Math.round((currentStep / 5) * 100)}% completado</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${(currentStep / 5) * 100}%` }}
                    ></div>
                </div>
            </div>

            {/* Form */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
                {renderCurrentStep()}

                {/* Navigation */}
                <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
                    <Button
                        variant="outline"
                        onClick={handlePrevious}
                        disabled={currentStep === 1}
                    >
                        Anterior
                    </Button>

                    {currentStep < 5 ? (
                        <Button onClick={handleNext}>
                            Siguiente
                        </Button>
                    ) : (
                        <Button onClick={handleSubmit}>
                            Completar Perfil
                        </Button>
                    )}
                </div>
            </div>
        </div>
    )
} 