#!/usr/bin/env node

/**
 * Script de prueba para la integración con DeepSeek AI
 * Usa el perfil real del usuario para probar personalización completa
 * Ejecutar: node test-ai-integration.js
 */

import { RecipeAgent } from './src/server/services/agents/RecipeAgent.js'

async function testAIIntegration() {
  console.log('🧪 Probando integración con DeepSeek AI...\n')
  
  try {
    const recipeAgent = RecipeAgent.getInstance()
    
    // Perfil real del usuario (basado en los datos que proporcionaste)
    const realUserProfile = {
      birthdate: new Date('1993-03-12'),
      sex: 'male',
      heightCm: 169,
      weightKg: 70,
      targetWeightKg: 70,
      activityLevel: 'moderate',
      primaryGoal: 'health_energy',
      medicalNotes: null,
      secondaryGoals: ['sport_performance'],
      dietStyle: 'omnivore',
      dietStyleOther: null,
      allergies: ['lactose'],
      allergiesOther: null,
      exclusions: ['queso'],
      maxTimePerMeal: 45,
      skillLevel: 'intermediate',
      equipment: ['airfryer', 'oven', 'microwave', 'basic_stove'],
      servingsDefault: 1,
      batchCooking: false,
      budgetLevel: 'medium',
      shoppingPlace: ['mixed'],
      favoriteCuisines: ['mediterranean', 'asian', 'mexican', 'american'],
      favoriteDishes: [],
      preferredFlavors: ['salty', 'spicy', 'acid', 'sweet'],
      avoidFlavors: ['very_sweet'],
      mealsPerDay: ['breakfast', 'lunch', 'dinner'],
      timezone: 'Europe/Madrid',
      emailDayOfWeek: 0,
      emailHour: '08:00',
      deliveryFormats: ['email', 'web'],
      gdprConsent: true,
      marketingConsent: false
    }
    
    // Request para generar receta de desayuno
    const testRequest = {
      mealType: 'breakfast',
      date: '2025-09-01',
      profile: realUserProfile,
      nutritionTarget: {
        kcal: 450,
        protein: 25,
        carbs: 55,
        fat: 18
      },
      constraints: {
        diet: 'omnivore',
        excluded_ingredients: ['queso'],
        allergens_avoided: ['lactose'],
        max_time_per_meal_min: 45,
        budget_level: 'medium'
      }
    }
    
    console.log('👤 Perfil del usuario:')
    console.log(`   - Hombre de ${new Date().getFullYear() - 1993} años`)
    console.log(`   - 169cm, 70kg (objetivo: mantener peso)`)
    console.log(`   - Actividad moderada, objetivo: salud y energía`)
    console.log(`   - Metas secundarias: rendimiento deportivo`)
    console.log(`   - Dieta: omnívora mediterránea/asiática`)
    console.log(`   - Alergias: lactosa, excluye: queso`)
    console.log(`   - Equipamiento: airfryer, horno, microondas, estufa`)
    console.log(`   - Nivel: intermedio, tiempo: 45 min, presupuesto: medio`)
    console.log(`   - Sabores: salado, picante, ácido, dulce (evita muy dulce)`)
    console.log(`   - Cocinas favoritas: mediterránea, asiática, mexicana, americana`)
    
    console.log('\n📝 Generando receta de desayuno personalizada...')
    const recipe = await recipeAgent.generateRecipe(testRequest)
    
    console.log('\n✅ Receta generada exitosamente:')
    console.log('📋 Nombre:', recipe.name)
    console.log('⏱️ Tiempo:', recipe.prep_time_min, 'minutos')
    console.log('🥗 Ingredientes:', recipe.ingredients.length)
    recipe.ingredients.forEach((ing, i) => {
      console.log(`   ${i + 1}. ${ing.name}: ${ing.quantity} ${ing.unit}`)
    })
    console.log('👨‍🍳 Pasos:', recipe.steps.length)
    recipe.steps.forEach((step, i) => {
      console.log(`   ${i + 1}. ${step}`)
    })
    console.log('📊 Nutrición:')
    console.log(`   - Calorías: ${recipe.nutrition.kcal} kcal`)
    console.log(`   - Proteína: ${recipe.nutrition.protein}g`)
    console.log(`   - Carbohidratos: ${recipe.nutrition.carbs}g`)
    console.log(`   - Grasa: ${recipe.nutrition.fat}g`)
    
    // Verificar personalización
    console.log('\n🔍 Verificación de personalización:')
    console.log(`   - ¿Respeta alergia a lactosa? ${!recipe.ingredients.some(ing => ing.name.toLowerCase().includes('leche') || ing.name.toLowerCase().includes('lactosa')) ? '✅' : '❌'}`)
    console.log(`   - ¿Evita queso? ${!recipe.ingredients.some(ing => ing.name.toLowerCase().includes('queso')) ? '✅' : '❌'}`)
    console.log(`   - ¿Tiempo apropiado? ${recipe.prep_time_min <= 45 ? '✅' : '❌'} (${recipe.prep_time_min} min)`)
    console.log(`   - ¿Calorías apropiadas? ${recipe.nutrition.kcal >= 400 && recipe.nutrition.kcal <= 500 ? '✅' : '❌'} (${recipe.nutrition.kcal} kcal)`)
    
    console.log('\n🎯 Prueba completada exitosamente!')
    
    // Probar con diferentes tipos de comida
    console.log('\n🔄 Probando con diferentes tipos de comida...')
    
    const mealTypes = ['lunch', 'dinner']
    for (const mealType of mealTypes) {
      const lunchRequest = { ...testRequest, mealType }
      console.log(`\n🍽️ Generando ${mealType}...`)
      
      try {
        const lunchRecipe = await recipeAgent.generateRecipe(lunchRequest)
        console.log(`✅ ${mealType} generado: ${lunchRecipe.name}`)
      } catch (error) {
        console.log(`❌ Error en ${mealType}:`, error.message)
      }
    }
    
  } catch (error) {
    console.error('❌ Error en la prueba:', error.message)
    
    if (error.message.includes('API key')) {
      console.log('\n💡 Para activar la IA real:')
      console.log('1. Obtén una API key de DeepSeek: https://platform.deepseek.com/')
      console.log('2. Agrega DEEPSEEK_API_KEY=tu-api-key en .env.local')
      console.log('3. Ejecuta este script nuevamente')
      console.log('\nℹ️ El sistema funcionará en modo mock hasta que configures la API key')
    }
  }
}

// Ejecutar la prueba
testAIIntegration() 