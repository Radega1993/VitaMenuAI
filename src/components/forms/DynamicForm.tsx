'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { OnboardingForm, OnboardingQuestion } from '@/types/onboarding'
import { useEffect, useState } from 'react'

interface DynamicFormProps {
  formDefinition: OnboardingForm
  onSubmit: (data: Record<string, any>) => void
  initialData?: Record<string, any>
}

export function DynamicForm({ formDefinition, onSubmit, initialData = {} }: DynamicFormProps) {
  const [currentSection, setCurrentSection] = useState(0)
  const [formData, setFormData] = useState<Record<string, any>>(initialData)
  const [errors, setErrors] = useState<Record<string, string>>({})

  console.log('DynamicForm: Render with formDefinition:', formDefinition)

  // Inicializar datos por defecto
  useEffect(() => {
    console.log('DynamicForm: useEffect for initializing default data')
    const defaultData = { ...initialData }
    
    formDefinition.sections.forEach(section => {
      section.questions.forEach(question => {
        if (question.default !== undefined && !(question.storage_key in defaultData)) {
          defaultData[question.storage_key] = question.default
        }
        // Inicializar arrays vacíos para campos de tipo tags y multi_select
        if ((question.type === 'tags' || question.type === 'multi_select') && !(question.storage_key in defaultData)) {
          defaultData[question.storage_key] = []
        }
      })
    })
    
    console.log('DynamicForm: Setting default data:', defaultData)
    setFormData(defaultData)
  }, [formDefinition, initialData])

  const handleInputChange = (storageKey: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [storageKey]: value
    }))
    
    // Limpiar error cuando el usuario empieza a escribir
    if (errors[storageKey]) {
      setErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors[storageKey]
        return newErrors
      })
    }
  }

  const validateQuestion = (question: OnboardingQuestion): string | null => {
    const value = formData[question.storage_key]
    
    if (question.validation?.required && (!value || (Array.isArray(value) && value.length === 0))) {
      return 'Este campo es obligatorio'
    }

    if (question.validation?.min !== undefined && value < question.validation.min) {
      return `El valor mínimo es ${question.validation.min}`
    }

    if (question.validation?.max !== undefined && value > question.validation.max) {
      return `El valor máximo es ${question.validation.max}`
    }

    if (question.validation?.max_length && typeof value === 'string' && value.length > question.validation.max_length) {
      return `Máximo ${question.validation.max_length} caracteres`
    }

    if (question.validation?.max_selected && Array.isArray(value) && value.length > question.validation.max_selected) {
      return `Máximo ${question.validation.max_selected} opciones`
    }

    if (question.validation?.min_selected && Array.isArray(value) && value.length < question.validation.min_selected) {
      return `Mínimo ${question.validation.min_selected} opciones`
    }

    return null
  }

  const validateSection = (sectionIndex: number): boolean => {
    const section = formDefinition.sections[sectionIndex]
    const newErrors: Record<string, string> = {}
    
    section.questions.forEach(question => {
      // Solo validar si la pregunta debe mostrarse
      if (shouldShowQuestion(question)) {
        const error = validateQuestion(question)
        if (error) {
          newErrors[question.storage_key] = error
        }
      }
    })

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const shouldShowQuestion = (question: OnboardingQuestion): boolean => {
    if (!question.show_if) return true
    
    const { question_id, operator, value } = question.show_if
    const dependentValue = formData[question_id]
    
    console.log(`shouldShowQuestion: ${question.id} - dependentValue: ${dependentValue}, operator: ${operator}, value: ${value}`)
    
    if (operator === 'equals') {
      const result = dependentValue === value
      console.log(`shouldShowQuestion: ${question.id} - equals result: ${result}`)
      return result
    } else if (operator === 'includes') {
      const result = Array.isArray(dependentValue) && dependentValue.includes(value)
      console.log(`shouldShowQuestion: ${question.id} - includes result: ${result}`)
      return result
    }
    
    return true
  }

  const handleNext = () => {
    if (validateSection(currentSection)) {
      if (currentSection < formDefinition.sections.length - 1) {
        setCurrentSection(currentSection + 1)
      }
    }
  }

  const handlePrevious = () => {
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1)
    }
  }

  const handleSubmit = () => {
    if (validateSection(currentSection)) {
      onSubmit(formData)
    }
  }

  const renderQuestion = (question: OnboardingQuestion) => {
    if (!shouldShowQuestion(question)) return null

    const value = formData[question.storage_key]
    const error = errors[question.storage_key]

    const commonProps = {
      className: `w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
        error ? 'border-red-500' : 'border-gray-300'
      }`
    }

    switch (question.type) {
      case 'text':
        return (
          <input
            type="text"
            value={formData[question.storage_key] || ''}
            onChange={(e) => handleInputChange(question.storage_key, e.target.value)}
            placeholder={question.placeholder}
            {...commonProps}
          />
        )

      case 'text_multiline':
        return (
          <textarea
            value={formData[question.storage_key] || ''}
            onChange={(e) => handleInputChange(question.storage_key, e.target.value)}
            placeholder={question.placeholder}
            rows={3}
            {...commonProps}
          />
        )

      case 'number':
        return (
          <div className="relative">
            <input
              type="number"
              value={formData[question.storage_key] || ''}
              onChange={(e) => handleInputChange(question.storage_key, parseFloat(e.target.value) || 0)}
              min={question.validation?.min}
              max={question.validation?.max}
              step={question.validation?.step}
              {...commonProps}
            />
            {question.unit && (
              <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                {question.unit}
              </span>
            )}
          </div>
        )

      case 'date':
        return (
          <input
            type="date"
            value={formData[question.storage_key] || ''}
            onChange={(e) => handleInputChange(question.storage_key, e.target.value)}
            min={question.validation?.min}
            {...commonProps}
          />
        )

      case 'time':
        return (
          <input
            type="time"
            value={formData[question.storage_key] || ''}
            onChange={(e) => handleInputChange(question.storage_key, e.target.value)}
            {...commonProps}
          />
        )

      case 'timezone':
        return (
          <select
            value={formData[question.storage_key] || ''}
            onChange={(e) => handleInputChange(question.storage_key, e.target.value)}
            {...commonProps}
          >
            <option value="">Seleccionar zona horaria</option>
            <option value="Europe/Madrid">Europe/Madrid (España)</option>
            <option value="Europe/London">Europe/London (Reino Unido)</option>
            <option value="America/New_York">America/New_York (Nueva York)</option>
            <option value="America/Los_Angeles">America/Los_Angeles (Los Ángeles)</option>
            <option value="Asia/Tokyo">Asia/Tokyo (Japón)</option>
          </select>
        )

      case 'single_select':
        return (
          <select
            value={formData[question.storage_key] || ''}
            onChange={(e) => handleInputChange(question.storage_key, e.target.value)}
            {...commonProps}
          >
            <option value="">Seleccionar</option>
            {question.options?.map((option) => (
              <option key={String(option.value)} value={String(option.value)}>
                {option.label}
              </option>
            ))}
          </select>
        )

      case 'multi_select':
        return (
          <div className="space-y-2">
            {question.options?.map((option) => (
              <label key={String(option.value)} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={Array.isArray(formData[question.storage_key]) && formData[question.storage_key].includes(option.value)}
                  onChange={(e) => {
                    const currentValues = Array.isArray(formData[question.storage_key]) ? formData[question.storage_key] : []
                    if (e.target.checked) {
                      handleInputChange(question.storage_key, [...currentValues, option.value])
                    } else {
                      handleInputChange(question.storage_key, currentValues.filter((v: any) => v !== option.value))
                    }
                  }}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">{option.label}</span>
              </label>
            ))}
          </div>
        )

      case 'boolean':
        return (
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={formData[question.storage_key] || false}
              onChange={(e) => handleInputChange(question.storage_key, e.target.checked)}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">{question.label}</span>
          </label>
        )

      case 'tags':
        return (
          <div>
            <input
              type="text"
              placeholder={question.placeholder}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ',') {
                  e.preventDefault()
                  const input = e.currentTarget
                  const tag = input.value.trim()
                  if (tag && (!question.validation?.max_items || (Array.isArray(formData[question.storage_key]) ? formData[question.storage_key].length : 0) < question.validation.max_items)) {
                    const currentTags = Array.isArray(formData[question.storage_key]) ? formData[question.storage_key] : []
                    handleInputChange(question.storage_key, [...currentTags, tag])
                    input.value = ''
                  }
                }
              }}
              onBlur={(e) => {
                const input = e.currentTarget
                const tag = input.value.trim()
                if (tag && (!question.validation?.max_items || (Array.isArray(formData[question.storage_key]) ? formData[question.storage_key].length : 0) < question.validation.max_items)) {
                  const currentTags = Array.isArray(formData[question.storage_key]) ? formData[question.storage_key] : []
                  handleInputChange(question.storage_key, [...currentTags, tag])
                  input.value = ''
                }
              }}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors[question.storage_key] ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {Array.isArray(formData[question.storage_key]) && formData[question.storage_key].length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {formData[question.storage_key].map((tag: any, index: number) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => {
                        const newTags = formData[question.storage_key].filter((_: any, i: number) => i !== index)
                        handleInputChange(question.storage_key, newTags)
                      }}
                      className="ml-1 inline-flex items-center justify-center w-4 h-4 rounded-full text-blue-400 hover:bg-blue-200 hover:text-blue-500"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
            <p className="text-xs text-gray-500 mt-1">
              Presiona Enter o coma (,) para agregar un ingrediente
            </p>
          </div>
        )

      default:
        return <div>Tipo de pregunta no soportado: {question.type}</div>
    }
  }

  const currentSectionData = formDefinition.sections[currentSection]
  const isLastSection = currentSection === formDefinition.sections.length - 1
  const progress = ((currentSection + 1) / formDefinition.sections.length) * 100

  console.log('DynamicForm: About to render with currentSectionData:', currentSectionData)

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{formDefinition.title}</h1>
        <p className="text-gray-600">Completa tu perfil paso a paso</p>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">
            Sección {currentSection + 1} de {formDefinition.sections.length}
          </span>
          <span className="text-sm text-gray-500">{Math.round(progress)}% completado</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Current Section */}
      <Card className="p-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          {currentSectionData.title}
        </h2>

        <div className="space-y-6">
          {currentSectionData.questions.map((question) => (
            <div key={question.id}>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {question.label}
                {question.validation?.required && <span className="text-red-500 ml-1">*</span>}
              </label>
              {renderQuestion(question)}
              {errors[question.storage_key] && (
                <p className="mt-1 text-sm text-red-600">{errors[question.storage_key]}</p>
              )}
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentSection === 0}
          >
            Anterior
          </Button>

          {isLastSection ? (
            <Button onClick={handleSubmit}>
              Completar Perfil
            </Button>
          ) : (
            <Button onClick={handleNext}>
              Siguiente
            </Button>
          )}
        </div>
      </Card>
    </div>
  )
} 