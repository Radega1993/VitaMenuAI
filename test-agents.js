// Script de prueba para el sistema de agentes
const { AgentOrchestrator } = require('./src/server/services/agents')

async function testAgents() {
  console.log('🧪 Probando sistema de agentes...')
  try {
    const orchestrator = AgentOrchestrator.getInstance()
    
    // Mock profile más simple
    const testProfile = {
      birthdate: new Date('1990-01-01'),
      sex: 'male',
      heightCm: 175,
      weightKg: 70,
      targetWeightKg: 70,
      activityLevel: 'moderate',
      primaryGoal: 'maintenance',
      medicalNotes: '',
      secondaryGoals: ['health_energy'],
      dietStyle: 'omnivore',
      dietStyleOther: '',
      allergies: ['none'],
      allergiesOther: '',
      exclusions: [],
      maxTimePerMeal: '30',
      skillLevel: 'intermediate',
      equipment: ['basic_stove', 'oven'],
      servingsDefault: 2,
      batchCooking: false,
      budgetLevel: 'medium',
      shoppingPlace: ['supermarket'],
      favoriteCuisines: ['mediterranean'],
      favoriteDishes: ['pasta', 'salad'],
      preferredFlavors: ['salty', 'sweet'],
      avoidFlavors: ['very_sweet'],
      mealsPerDay: ['breakfast', 'lunch', 'dinner']
    }
    
    const request = {
      profile: testProfile,
      weekStartDate: new Date(),
      mealsPerDay: ['breakfast', 'lunch', 'dinner'],
      locale: 'es-ES',
      timezone: 'Europe/Madrid'
    }
    
    console.log('📋 Generando plan de prueba...')
    const plan = await orchestrator.generateCompletePlan(request)
    
    console.log('✅ Plan generado exitosamente!')
    console.log('📊 Resumen del plan:')
    console.log(`- Versión: ${plan.version}`)
    console.log(`- Locale: ${plan.locale}`)
    console.log(`- Días: ${plan.days.length}`)
    
    for (const day of plan.days) {
      console.log(`  📅 ${day.date}: ${day.meals.length} comidas`)
      for (const meal of day.meals) {
        console.log(`    🍽️ ${meal.name} (${meal.nutrition.kcal} kcal)`)
      }
    }
    
    console.log('🎉 ¡Sistema de agentes funcionando correctamente!')
    
  } catch (error) {
    console.error('❌ Error en la prueba:', error)
    console.error('Stack trace:', error.stack)
  }
}

testAgents() 