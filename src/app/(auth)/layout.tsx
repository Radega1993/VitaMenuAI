import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Autenticación - VitaMenuAI',
    description: 'Inicia sesión o regístrate en VitaMenuAI',
}

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="min-h-screen">
            {children}
        </div>
    )
} 