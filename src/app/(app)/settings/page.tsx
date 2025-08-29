'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState('profile')
    const [profileData, setProfileData] = useState({
        firstName: 'Juan',
        lastName: 'Pérez',
        email: 'juan.perez@email.com',
        birthdate: '1990-05-15',
        gender: 'male',
        height: '175',
        weight: '70',
        activityLevel: 'moderate'
    })

    const [preferences, setPreferences] = useState({
        dietType: 'omnivore',
        allergies: ['Gluten'],
        dislikes: ['Brócoli', 'Pescado'],
        cookingSkill: 'intermediate',
        maxTimePerMeal: '30',
        mealsPerDay: '3',
        householdSize: '2',
        budget: 'medium'
    })

    const [notifications, setNotifications] = useState({
        emailReminders: true,
        weeklyPlan: true,
        newRecipes: false,
        tips: true
    })

    const handleProfileChange = (field: string, value: string) => {
        setProfileData(prev => ({
            ...prev,
            [field]: value
        }))
    }

    const handlePreferencesChange = (field: string, value: any) => {
        setPreferences(prev => ({
            ...prev,
            [field]: value
        }))
    }

    const handleNotificationChange = (field: string, value: boolean) => {
        setNotifications(prev => ({
            ...prev,
            [field]: value
        }))
    }

    const handleSave = () => {
        console.log('Guardando configuración...')
        // TODO: Implementar guardado
    }

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Configuración</h1>
                <p className="text-gray-600">Gestiona tu perfil y preferencias</p>
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-200">
                <nav className="-mb-px flex space-x-8">
                    {[
                        { id: 'profile', name: 'Perfil', icon: '👤' },
                        { id: 'preferences', name: 'Preferencias', icon: '⚙️' },
                        { id: 'notifications', name: 'Notificaciones', icon: '🔔' },
                        { id: 'privacy', name: 'Privacidad', icon: '🔒' }
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`py-2 px-1 border-b-2 font-medium text-sm ${activeTab === tab.id
                                    ? 'border-blue-500 text-blue-600'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                }`}
                        >
                            <span className="mr-2">{tab.icon}</span>
                            {tab.name}
                        </button>
                    ))}
                </nav>
            </div>

            {/* Tab Content */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                {activeTab === 'profile' && (
                    <div className="p-6">
                        <h2 className="text-xl font-semibold text-gray-900 mb-6">Información Personal</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Nombre
                                </label>
                                <input
                                    type="text"
                                    value={profileData.firstName}
                                    onChange={(e) => handleProfileChange('firstName', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Apellido
                                </label>
                                <input
                                    type="text"
                                    value={profileData.lastName}
                                    onChange={(e) => handleProfileChange('lastName', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Correo electrónico
                                </label>
                                <input
                                    type="email"
                                    value={profileData.email}
                                    onChange={(e) => handleProfileChange('email', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Fecha de nacimiento
                                </label>
                                <input
                                    type="date"
                                    value={profileData.birthdate}
                                    onChange={(e) => handleProfileChange('birthdate', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Género
                                </label>
                                <select
                                    value={profileData.gender}
                                    onChange={(e) => handleProfileChange('gender', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                >
                                    <option value="male">Masculino</option>
                                    <option value="female">Femenino</option>
                                    <option value="other">Otro</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Altura (cm)
                                </label>
                                <input
                                    type="number"
                                    value={profileData.height}
                                    onChange={(e) => handleProfileChange('height', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Peso (kg)
                                </label>
                                <input
                                    type="number"
                                    value={profileData.weight}
                                    onChange={(e) => handleProfileChange('weight', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Nivel de actividad
                                </label>
                                <select
                                    value={profileData.activityLevel}
                                    onChange={(e) => handleProfileChange('activityLevel', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                >
                                    <option value="sedentary">Sedentario</option>
                                    <option value="light">Ligero</option>
                                    <option value="moderate">Moderado</option>
                                    <option value="active">Activo</option>
                                    <option value="very_active">Muy activo</option>
                                </select>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'preferences' && (
                    <div className="p-6">
                        <h2 className="text-xl font-semibold text-gray-900 mb-6">Preferencias Nutricionales</h2>
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Tipo de dieta
                                </label>
                                <select
                                    value={preferences.dietType}
                                    onChange={(e) => handlePreferencesChange('dietType', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                >
                                    <option value="omnivore">Omnívora</option>
                                    <option value="vegetarian">Vegetariana</option>
                                    <option value="vegan">Vegana</option>
                                    <option value="pescatarian">Pescetariana</option>
                                    <option value="keto">Cetogénica</option>
                                    <option value="paleo">Paleo</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Alergias e intolerancias
                                </label>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                                    {['Gluten', 'Lactosa', 'Huevos', 'Frutos secos', 'Mariscos', 'Soya'].map((allergy) => (
                                        <label key={allergy} className="flex items-center">
                                            <input
                                                type="checkbox"
                                                checked={preferences.allergies.includes(allergy)}
                                                onChange={(e) => {
                                                    const current = preferences.allergies
                                                    if (e.target.checked) {
                                                        handlePreferencesChange('allergies', [...current, allergy])
                                                    } else {
                                                        handlePreferencesChange('allergies', current.filter(a => a !== allergy))
                                                    }
                                                }}
                                                className="mr-2"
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
                                    value={preferences.dislikes.join(', ')}
                                    onChange={(e) => handlePreferencesChange('dislikes', e.target.value.split(', ').filter(item => item.trim()))}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                    rows={3}
                                    placeholder="Ej: brócoli, pescado, etc. (separados por comas)"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Nivel de habilidad culinaria
                                    </label>
                                    <select
                                        value={preferences.cookingSkill}
                                        onChange={(e) => handlePreferencesChange('cookingSkill', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                    >
                                        <option value="beginner">Principiante</option>
                                        <option value="intermediate">Intermedio</option>
                                        <option value="advanced">Avanzado</option>
                                        <option value="expert">Experto</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Tiempo máximo por comida (minutos)
                                    </label>
                                    <select
                                        value={preferences.maxTimePerMeal}
                                        onChange={(e) => handlePreferencesChange('maxTimePerMeal', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                    >
                                        <option value="15">15 minutos</option>
                                        <option value="30">30 minutos</option>
                                        <option value="45">45 minutos</option>
                                        <option value="60">1 hora</option>
                                        <option value="90">1.5 horas</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'notifications' && (
                    <div className="p-6">
                        <h2 className="text-xl font-semibold text-gray-900 mb-6">Notificaciones</h2>
                        <div className="space-y-4">
                            {[
                                { key: 'emailReminders', label: 'Recordatorios por email', description: 'Recibe recordatorios de tus comidas' },
                                { key: 'weeklyPlan', label: 'Nuevo plan semanal', description: 'Notificación cuando se genere tu nuevo plan' },
                                { key: 'newRecipes', label: 'Nuevas recetas', description: 'Descubre nuevas recetas personalizadas' },
                                { key: 'tips', label: 'Consejos nutricionales', description: 'Recibe consejos y tips de nutrición' }
                            ].map((notification) => (
                                <div key={notification.key} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                                    <div>
                                        <h3 className="font-medium text-gray-900">{notification.label}</h3>
                                        <p className="text-sm text-gray-600">{notification.description}</p>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={notifications[notification.key as keyof typeof notifications]}
                                            onChange={(e) => handleNotificationChange(notification.key, e.target.checked)}
                                            className="sr-only peer"
                                        />
                                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                                    </label>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'privacy' && (
                    <div className="p-6">
                        <h2 className="text-xl font-semibold text-gray-900 mb-6">Privacidad y Seguridad</h2>
                        <div className="space-y-6">
                            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                                <h3 className="font-medium text-yellow-800 mb-2">Exportar datos</h3>
                                <p className="text-sm text-yellow-700 mb-3">
                                    Descarga todos tus datos personales en formato JSON
                                </p>
                                <Button variant="outline" size="sm">
                                    Exportar datos
                                </Button>
                            </div>

                            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                                <h3 className="font-medium text-red-800 mb-2">Eliminar cuenta</h3>
                                <p className="text-sm text-red-700 mb-3">
                                    Esta acción no se puede deshacer. Se eliminarán todos tus datos permanentemente.
                                </p>
                                <Button variant="outline" size="sm" className="text-red-600 border-red-300 hover:bg-red-50">
                                    Eliminar cuenta
                                </Button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Save Button */}
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                    <div className="flex justify-end">
                        <Button onClick={handleSave}>
                            Guardar cambios
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
} 