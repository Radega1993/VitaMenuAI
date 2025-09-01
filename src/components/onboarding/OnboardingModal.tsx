'use client'

import { DynamicForm } from '@/components/forms/DynamicForm'
import { getOnboardingForm } from '@/lib/onboarding-config'
import { useMemo, useState } from 'react'
import { toast } from 'sonner'

interface OnboardingModalProps {
  isOpen: boolean
  onComplete: () => void
}

export function OnboardingModal({ isOpen, onComplete }: OnboardingModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const formDefinition = useMemo(() => {
    console.log('OnboardingModal: Getting form definition...')
    const form = getOnboardingForm()
    console.log('OnboardingModal: Form definition:', form)
    return form
  }, [])

  const handleSubmit = async (formData: Record<string, any>) => {
    setIsSubmitting(true)
    
    try {
      const response = await fetch('/api/user/onboarding', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ formData }),
      })

      if (response.ok) {
        toast.success('¡Perfecto! Tu perfil está listo 🎉')
        onComplete()
      } else {
        const error = await response.json()
        toast.error(error.message || 'Ups, algo salió mal. ¡Inténtalo de nuevo!')
      }
    } catch (error) {
      console.error('Error submitting onboarding:', error)
      toast.error('Error de conexión. ¡Inténtalo de nuevo!')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop con gradiente */}
      <div className="fixed inset-0 bg-gradient-to-br from-blue-900/90 via-purple-900/90 to-indigo-900/90 backdrop-blur-sm" />
      
      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4 text-center">
        <div className="relative transform overflow-hidden rounded-2xl bg-white text-left shadow-2xl transition-all w-full max-w-7xl max-h-[95vh] border border-gray-100">
          
          {/* Header con diseño atractivo */}
          <div className="relative overflow-hidden">
            {/* Fondo con patrón */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600">
              <div className="absolute inset-0 opacity-30">
                <div className="absolute inset-0" style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
                }} />
              </div>
            </div>
            
            {/* Contenido del header */}
            <div className="relative px-8 py-8">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  {/* Icono y título principal */}
                  <div className="flex items-center mb-4">
                    <div className="bg-white/20 backdrop-blur-sm rounded-full p-3 mr-4">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    </div>
                    <div>
                      <h1 className="text-4xl font-bold text-white mb-2">
                        ¡Hola! 👋 Bienvenido a VitaMenuAI
                      </h1>
                      <p className="text-xl text-blue-100 leading-relaxed">
                        Vamos a crear tu plan nutricional personalizado en solo 5 minutos
                      </p>
                    </div>
                  </div>
                  
                  {/* Beneficios destacados */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                      <div className="flex items-center">
                        <span className="text-2xl mr-2">🎯</span>
                        <div>
                          <h3 className="font-semibold text-white">Planes personalizados</h3>
                          <p className="text-blue-100 text-sm">Adaptados a tus objetivos</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                      <div className="flex items-center">
                        <span className="text-2xl mr-2">🤖</span>
                        <div>
                          <h3 className="font-semibold text-white">IA inteligente</h3>
                          <p className="text-blue-100 text-sm">Recetas que te encantarán</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                      <div className="flex items-center">
                        <span className="text-2xl mr-2">📱</span>
                        <div>
                          <h3 className="font-semibold text-white">Lista de compra</h3>
                          <p className="text-blue-100 text-sm">Organizada y práctica</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Badge de paso obligatorio */}
                <div className="ml-6">
                  <div className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg transform rotate-3 hover:rotate-0 transition-transform">
                    ✨ Paso obligatorio
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contenido del formulario */}
          <div className="px-8 py-8 max-h-[60vh] overflow-y-auto bg-gradient-to-b from-gray-50 to-white">
            {formDefinition ? (
              <div>
                {/* Mensaje motivacional */}
                <div className="text-center mb-8">
                  <div className="inline-flex items-center bg-blue-50 border border-blue-200 rounded-full px-6 py-3 mb-4">
                    <span className="text-blue-600 mr-2">💡</span>
                    <span className="text-blue-800 font-medium">
                      Cuanto más nos cuentes, mejor será tu experiencia
                    </span>
                  </div>
                  <p className="text-gray-600 text-lg">
                    <strong>¡No te preocupes!</strong> Puedes cambiar estas preferencias en cualquier momento desde tu perfil.
                  </p>
                </div>

                {/* Formulario */}
                <DynamicForm
                  formDefinition={formDefinition}
                  onSubmit={handleSubmit}
                  initialData={{}}
                />
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-6"></div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Preparando tu experiencia personalizada</h3>
                <p className="text-gray-600">Esto solo tomará un momento...</p>
              </div>
            )}
          </div>

          {/* Footer motivacional */}
          <div className="bg-gradient-to-r from-gray-50 to-blue-50 px-8 py-6 border-t border-gray-200">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="flex-1 mb-4 md:mb-0">
                <div className="flex items-center text-gray-700">
                  <span className="text-2xl mr-3">🚀</span>
                  <div>
                    <p className="font-semibold text-gray-900">¿Listo para transformar tu alimentación?</p>
                    <p className="text-gray-600 text-sm">
                      Con tu perfil completo, tendrás acceso a planes semanales, recetas exclusivas y mucho más
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <div className="text-2xl">⏱️</div>
                  <div className="text-xs text-gray-500">Solo 5 min</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl">🔒</div>
                  <div className="text-xs text-gray-500">100% seguro</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl">🎁</div>
                  <div className="text-xs text-gray-500">Gratis</div>
                </div>
              </div>
            </div>
            
            <div className="mt-4 text-center">
              <p className="text-sm text-gray-500 italic">
                💝 <strong>Bonus:</strong> Recibirás tu primer plan nutricional personalizado en menos de 24 horas
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Loading overlay mejorado */}
      {isSubmitting && (
        <div className="fixed inset-0 z-60 bg-black/50 backdrop-blur-sm flex items-center justify-center">
          <div className="bg-white rounded-2xl p-8 text-center shadow-2xl border border-gray-200 max-w-md mx-4">
            <div className="relative">
              <div className="animate-spin rounded-full h-20 w-20 border-b-2 border-blue-600 mx-auto mb-6"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-3xl">🎯</span>
              </div>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">¡Creando tu perfil personalizado!</h3>
            <p className="text-gray-600 mb-4">Estamos configurando todo para que tengas la mejor experiencia posible</p>
            <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
} 