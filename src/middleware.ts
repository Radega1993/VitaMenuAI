import { withAuth } from 'next-auth/middleware'

export default withAuth(
    function middleware(req) {
        // Permitir acceso a todas las rutas si el usuario está autenticado
        return null
    },
    {
        callbacks: {
            authorized: ({ token, req }) => {
                // Si no hay token y estamos en una ruta protegida
                if (!token) {
                    // Redirigir a la página principal en lugar de signin
                    if (req.nextUrl.pathname.startsWith('/dashboard') || 
                        req.nextUrl.pathname.startsWith('/plan') ||
                        req.nextUrl.pathname.startsWith('/recipes') ||
                        req.nextUrl.pathname.startsWith('/shopping-list') ||
                        req.nextUrl.pathname.startsWith('/settings')) {
                        return false
                    }
                }
                return true
            }
        },
        pages: {
            signIn: '/'
        }
    }
)

export const config = {
    matcher: [
        // Solo proteger las rutas de la aplicación, no las de autenticación ni API
        '/((?!auth|api|_next/static|_next/image|favicon.ico|public).*)',
    ],
} 