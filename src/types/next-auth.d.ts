import 'next-auth'

declare module 'next-auth' {
    interface Session {
        user: {
            id: string
            name?: string | null
            email?: string | null
            image?: string | null
            profile?: any
            subscription?: any
        }
    }

    interface User {
        id: string
        name?: string | null
        email?: string | null
        image?: string | null
        profile?: any
        subscription?: any
    }
}

declare module 'next-auth/jwt' {
    interface JWT {
        id: string
        profile?: any
        subscription?: any
    }
} 