import { Header } from '@/components/layout/Header'
import { OnboardingProvider } from '@/components/onboarding/OnboardingProvider'

export default function AppLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="min-h-screen bg-gray-50">
            <Header />
            <OnboardingProvider>
                <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                    {children}
                </main>
            </OnboardingProvider>
        </div>
    )
} 