import { prisma } from '@/server/db/prisma'
import { hash } from 'bcryptjs'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

// Schema de validación para el registro
const signupSchema = z.object({
    name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
    email: z.string().email('Email inválido'),
    password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
})

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        
        // Validar datos de entrada
        const validatedData = signupSchema.parse(body)
        
        // Verificar si el usuario ya existe
        const existingUser = await prisma.user.findUnique({
            where: { email: validatedData.email }
        })
        
        if (existingUser) {
            return NextResponse.json(
                { error: 'Ya existe un usuario con este email' },
                { status: 400 }
            )
        }
        
        // Hashear la contraseña
        const hashedPassword = await hash(validatedData.password, 12)
        
        // Crear el usuario
        const user = await prisma.user.create({
            data: {
                name: validatedData.name,
                email: validatedData.email,
                password: hashedPassword,
                emailVerified: new Date(),
            }
        })
        
        // Crear un perfil básico para el usuario
        await prisma.profile.create({
            data: {
                userId: user.id,
                dietStyle: 'balanced',
                allergies: [],
                exclusions: [],
                maxTimePerMeal: 30,
                skillLevel: 'beginner',
                servingsDefault: 2,
                budgetLevel: 'medium',
                favoriteCuisines: [],
                mealsPerDay: ['breakfast', 'lunch', 'dinner'],
                timezone: 'Europe/Madrid',
                emailDayOfWeek: 1,
                emailHour: '08:00',
                deliveryFormats: ['email', 'web'],
                gdprConsent: true,
                marketingConsent: false,
            }
        })
        
        // Crear una suscripción gratuita por defecto
        await prisma.subscription.create({
            data: {
                userId: user.id,
                plan: 'free',
                status: 'active',
                currentPeriodStart: new Date(),
                currentPeriodEnd: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 año
            }
        })
        
        return NextResponse.json(
            { 
                message: 'Usuario creado exitosamente',
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email
                }
            },
            { status: 201 }
        )
        
    } catch (error) {
        console.error('Signup error:', error)
        
        if (error instanceof z.ZodError) {
            return NextResponse.json(
                { error: 'Datos de entrada inválidos', details: error.errors },
                { status: 400 }
            )
        }
        
        return NextResponse.json(
            { error: 'Error interno del servidor' },
            { status: 500 }
        )
    }
} 