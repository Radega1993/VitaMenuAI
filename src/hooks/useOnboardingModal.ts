'use client'

import { useOnboarding } from '@/hooks/useOnboarding'
import { useEffect, useState } from 'react'

export function useOnboardingModal() {
  const { hasCompletedOnboarding, isLoading, isAuthenticated } = useOnboarding()
  const [showOnboarding, setShowOnboarding] = useState(false)

  useEffect(() => {
    console.log('useOnboardingModal: useEffect triggered with:', { 
      hasCompletedOnboarding, 
      isLoading, 
      isAuthenticated 
    })
    
    if (!isLoading && isAuthenticated && hasCompletedOnboarding === false) {
      console.log('useOnboardingModal: Showing onboarding modal')
      setShowOnboarding(true)
    } else {
      console.log('useOnboardingModal: Hiding onboarding modal')
      setShowOnboarding(false)
    }
  }, [hasCompletedOnboarding, isLoading, isAuthenticated])

  const handleOnboardingComplete = () => {
    console.log('useOnboardingModal: Onboarding completed, hiding modal')
    setShowOnboarding(false)
    // Recargar la página para actualizar el estado
    window.location.reload()
  }

  return {
    showOnboarding,
    handleOnboardingComplete,
    isLoading,
    isAuthenticated,
    hasCompletedOnboarding
  }
} 