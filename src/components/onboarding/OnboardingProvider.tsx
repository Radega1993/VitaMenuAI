'use client'

import { useOnboardingModal } from '@/hooks/useOnboardingModal'
import { OnboardingModal } from './OnboardingModal'

export function OnboardingProvider({ children }: { children: React.ReactNode }) {
  const { showOnboarding, handleOnboardingComplete } = useOnboardingModal()

  return (
    <>
      {children}
      
      {/* Modal de Onboarding */}
      <OnboardingModal 
        isOpen={showOnboarding} 
        onComplete={handleOnboardingComplete}
      />
    </>
  )
} 