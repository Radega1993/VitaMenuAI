import { authOptions } from '@/lib/auth-config'
import { prisma } from '@/server/db/prisma'
import { getServerSession } from 'next-auth'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const body = await request.json()
    const { userId } = body

    // Verificar que el userId de la sesión coincide con el enviado
    if (session.user.id !== userId) {
      return NextResponse.json({ error: 'ID de usuario no coincide' }, { status: 403 })
    }

    // Verificar que el usuario existe en la base de datos
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, email: true, name: true }
    })

    if (!user) {
      console.error(`❌ Usuario no encontrado en base de datos: ${userId}`)
      return NextResponse.json({ 
        error: 'Usuario no encontrado en la base de datos',
        shouldSignOut: true 
      }, { status: 404 })
    }

    console.log(`✅ Usuario validado: ${user.email}`)
    return NextResponse.json({ 
      valid: true, 
      user: { id: user.id, email: user.email, name: user.name } 
    })

  } catch (error) {
    console.error('❌ Error validando usuario:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
} 