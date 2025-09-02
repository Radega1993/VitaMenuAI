import { authOptions } from '@/lib/auth-config'
import { prisma } from '@/server/db/prisma'
import { getServerSession } from 'next-auth'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    console.log('🔍 Onboarding API: Session data:', {
      hasSession: !!session,
      hasUser: !!session?.user,
      userId: session?.user?.id,
      userEmail: session?.user?.email,
      sessionKeys: session ? Object.keys(session) : [],
      userKeys: session?.user ? Object.keys(session.user) : []
    })
    
    if (!session?.user?.id) {
      console.error('❌ Onboarding API: No session or user ID')
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const body = await request.json()
    const { formData } = body

    console.log('Onboarding API: Received formData:', formData)
    console.log('Onboarding API: batchCooking value:', formData['plan.batch_cooking'], 'type:', typeof formData['plan.batch_cooking'])
    console.log('Onboarding API: gdprConsent value:', formData['consent.gdpr'], 'type:', typeof formData['consent.gdpr'])
    console.log('🔍 Onboarding API: Using userId:', session.user.id)

    // Verificar que el usuario existe en la base de datos
    const userExists = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { id: true, email: true, name: true }
    })
    
    if (!userExists) {
      console.error('❌ Onboarding API: User not found in database:', session.user.id)
      return NextResponse.json({ 
        error: 'Usuario no encontrado en la base de datos',
        shouldSignOut: true 
      }, { status: 404 })
    }
    
    console.log('✅ Onboarding API: User verified in database:', userExists.email)

    // Mapear los datos del formulario a la estructura de la base de datos
    const profileData = {
      userId: session.user.id,
      
      // Datos personales
      birthdate: formData['profile.birthdate'] ? new Date(formData['profile.birthdate']) : null,
      sex: formData['profile.sex'] || null,
      heightCm: formData['profile.height_cm'] ? parseInt(formData['profile.height_cm']) : null,
      weightKg: formData['profile.weight_kg'] ? parseFloat(formData['profile.weight_kg']) : null,
      targetWeightKg: formData['profile.target_weight_kg'] ? parseFloat(formData['profile.target_weight_kg']) : null,
      activityLevel: formData['profile.activity_level'] || null,
      
      // Objetivos
      primaryGoal: formData['goal.primary'] || null,
      medicalNotes: formData['goal.medical_notes'] || null,
      secondaryGoals: formData['goal.secondary'] || [],
      
      // Preferencias dietéticas
      dietStyle: formData['diet.style'] || null,
      dietStyleOther: formData['diet.style_other'] || null,
      allergies: formData['diet.allergies'] || [],
      allergiesOther: formData['diet.allergies_other'] || null,
      exclusions: formData['diet.exclusions'] || [],
      
      // Preferencias de cocina
      maxTimePerMeal: formData['cook.time_max_min'] ? parseInt(formData['cook.time_max_min']) : null,
      skillLevel: formData['cook.skill_level'] || null,
      equipment: formData['cook.equipment'] || [],
      
      // Logística
      servingsDefault: formData['plan.servings_default'] ? parseInt(formData['plan.servings_default']) : 1,
      batchCooking: formData['plan.batch_cooking'] === true || formData['plan.batch_cooking'] === 'true',
      budgetLevel: formData['plan.budget_level'] || null,
      shoppingPlace: formData['plan.shopping_place'] || [],
      
      // Gustos y estilo
      favoriteCuisines: formData['taste.cuisines'] || [],
      favoriteDishes: formData['taste.favorite_dishes'] || [],
      preferredFlavors: formData['taste.flavors_preferred'] || [],
      avoidFlavors: formData['taste.flavors_avoid'] || [],
      
      // Entrega del plan
      mealsPerDay: formData['plan.meals_per_day'] || ['breakfast', 'lunch', 'dinner'],
      timezone: formData['delivery.timezone'] || 'Europe/Madrid',
      emailDayOfWeek: formData['delivery.email_dow'] ? parseInt(formData['delivery.email_dow']) : 1,
      emailHour: formData['delivery.email_hour'] || '08:00',
      deliveryFormats: formData['delivery.formats'] || ['email', 'web'],
      
      // Consentimiento
      gdprConsent: formData['consent.gdpr'] === true || formData['consent.gdpr'] === 'true',
      marketingConsent: formData['consent.marketing'] === true || formData['consent.marketing'] === 'true',
    }

    // Crear o actualizar el perfil
    const profile = await prisma.profile.upsert({
      where: { userId: session.user.id },
      update: profileData,
      create: profileData
    })

    // Crear o actualizar el horario de emails
    if (profile.emailDayOfWeek && profile.emailHour) {
      await prisma.emailSchedule.upsert({
        where: { userId: session.user.id },
        update: {
          dayOfWeek: profile.emailDayOfWeek,
          hour: profile.emailHour,
          timezone: profile.timezone,
          isActive: true
        },
        create: {
          userId: session.user.id,
          dayOfWeek: profile.emailDayOfWeek,
          hour: profile.emailHour,
          timezone: profile.timezone,
          isActive: true
        }
      })
    }

    return NextResponse.json({
      success: true,
      profile,
      message: 'Perfil actualizado correctamente'
    })

  } catch (error) {
    console.error('Error saving onboarding data:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
} 