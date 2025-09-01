import { OnboardingForm } from '@/types/onboarding'

export const onboardingFormConfig: { forms: OnboardingForm[] } = {
  "forms": [
    {
      "form_id": "onboarding_v1",
      "title": "Cuestionario inicial",
      "sections": [
        {
          "section_id": "personal",
          "title": "Datos personales",
          "questions": [
            {
              "id": "birthdate",
              "type": "date",
              "label": "Fecha de nacimiento",
              "validation": { "required": true, "min": "1900-01-01" },
              "storage_key": "profile.birthdate"
            },
            {
              "id": "sex",
              "type": "single_select",
              "label": "Sexo/Género",
              "options": [
                { "value": "male", "label": "Hombre" },
                { "value": "female", "label": "Mujer" },
                { "value": "other", "label": "Otro" },
                { "value": "na", "label": "Prefiero no decir" }
              ],
              "validation": { "required": true },
              "storage_key": "profile.sex"
            },
            {
              "id": "height_cm",
              "type": "number",
              "label": "Altura (cm)",
              "unit": "cm",
              "validation": { "required": true, "min": 100, "max": 250, "step": 1 },
              "storage_key": "profile.height_cm"
            },
            {
              "id": "weight_kg",
              "type": "number",
              "label": "Peso actual (kg)",
              "unit": "kg",
              "validation": { "required": true, "min": 30, "max": 300, "step": 0.1 },
              "storage_key": "profile.weight_kg"
            },
            {
              "id": "target_weight_kg",
              "type": "number",
              "label": "Peso objetivo (kg)",
              "unit": "kg",
              "validation": { "required": false, "min": 30, "max": 300, "step": 0.1 },
              "storage_key": "profile.target_weight_kg"
            },
            {
              "id": "activity_level",
              "type": "single_select",
              "label": "Nivel de actividad física",
              "options": [
                { "value": "sedentary", "label": "Sedentario" },
                { "value": "light", "label": "Ligero (1–3 días/sem)" },
                { "value": "moderate", "label": "Moderado (3–5 días/sem)" },
                { "value": "active", "label": "Activo (6–7 días/sem)" },
                { "value": "very_active", "label": "Muy activo (doble sesión/trabajo físico)" }
              ],
              "validation": { "required": true },
              "storage_key": "profile.activity_level"
            }
          ]
        },
        {
          "section_id": "goal",
          "title": "Objetivo nutricional",
          "questions": [
            {
              "id": "primary_goal",
              "type": "single_select",
              "label": "Meta principal",
              "options": [
                { "value": "fat_loss", "label": "Perder peso" },
                { "value": "maintenance", "label": "Mantener peso" },
                { "value": "muscle_gain", "label": "Ganar músculo" },
                { "value": "health_energy", "label": "Mejorar energía/salud" },
                { "value": "medical_diet", "label": "Dieta especial/médica" }
              ],
              "validation": { "required": true },
              "storage_key": "goal.primary"
            },
            {
              "id": "medical_notes",
              "type": "text_multiline",
              "label": "Detalles dieta especial (si aplica)",
              "validation": { "required": false, "max_length": 500 },
              "show_if": { "question_id": "primary_goal", "operator": "equals", "value": "medical_diet" },
              "storage_key": "goal.medical_notes"
            },
            {
              "id": "secondary_goals",
              "type": "multi_select",
              "label": "Sub-metas",
              "options": [
                { "value": "digestion", "label": "Mejorar digestión" },
                { "value": "lower_sugar", "label": "Reducir azúcar" },
                { "value": "higher_fiber", "label": "Aumentar fibra" },
                { "value": "sport_performance", "label": "Rendimiento deportivo" }
              ],
              "validation": { "required": false, "max_selected": 3 },
              "storage_key": "goal.secondary"
            }
          ]
        },
        {
          "section_id": "diet_allergies",
          "title": "Dieta, alergias y exclusiones",
          "questions": [
            {
              "id": "diet_style",
              "type": "single_select",
              "label": "Estilo de dieta preferido",
              "options": [
                { "value": "omnivore", "label": "Omnívoro" },
                { "value": "vegetarian", "label": "Vegetariano" },
                { "value": "vegan", "label": "Vegano" },
                { "value": "pescetarian", "label": "Pescetariano" },
                { "value": "flexitarian", "label": "Flexitariano" },
                { "value": "keto", "label": "Keto/low-carb" },
                { "value": "mediterranean", "label": "Mediterránea" },
                { "value": "other", "label": "Otra" }
              ],
              "validation": { "required": true },
              "storage_key": "diet.style"
            },
            {
              "id": "diet_style_other",
              "type": "text",
              "label": "Describe tu dieta",
              "validation": { "required": true, "max_length": 120 },
              "show_if": { "question_id": "diet_style", "operator": "equals", "value": "other" },
              "storage_key": "diet.style_other"
            },
            {
              "id": "allergies",
              "type": "multi_select",
              "label": "Alergias/Intolerancias",
              "options": [
                { "value": "gluten", "label": "Gluten" },
                { "value": "lactose", "label": "Lactosa" },
                { "value": "nuts", "label": "Frutos secos" },
                { "value": "soy", "label": "Soja" },
                { "value": "egg", "label": "Huevo" },
                { "value": "fish_shellfish", "label": "Pescado/Marisco" },
                { "value": "sesame", "label": "Sésamo" },
                { "value": "none", "label": "Ninguna" },
                { "value": "other", "label": "Otras (especifica)" }
              ],
              "validation": { "required": true },
              "storage_key": "diet.allergies"
            },
            {
              "id": "allergies_other",
              "type": "text_multiline",
              "label": "Otras alergias/intolerancias",
              "validation": { "required": true, "max_length": 300 },
              "show_if": { "question_id": "allergies", "operator": "includes", "value": "other" },
              "storage_key": "diet.allergies_other"
            },
            {
              "id": "exclusions",
              "type": "tags",
              "label": "Ingredientes que no te gustan o quieres evitar",
              "placeholder": "Ej: berenjena, coliflor, cilantro",
              "validation": { "required": false, "max_items": 30, "max_item_length": 40 },
              "storage_key": "diet.exclusions"
            }
          ]
        },
        {
          "section_id": "cooking_prefs",
          "title": "Preferencias de cocina",
          "questions": [
            {
              "id": "max_time_per_meal",
              "type": "single_select",
              "label": "Tiempo máximo por comida",
              "options": [
                { "value": 10, "label": "≤ 10 min" },
                { "value": 20, "label": "15–20 min" },
                { "value": 30, "label": "20–30 min" },
                { "value": 45, "label": "Hasta 45 min" }
              ],
              "validation": { "required": true },
              "storage_key": "cook.time_max_min"
            },
            {
              "id": "skill_level",
              "type": "single_select",
              "label": "Nivel de cocina",
              "options": [
                { "value": "beginner", "label": "Principiante" },
                { "value": "intermediate", "label": "Intermedio" },
                { "value": "advanced", "label": "Avanzado" }
              ],
              "validation": { "required": true },
              "storage_key": "cook.skill_level"
            },
            {
              "id": "equipment",
              "type": "multi_select",
              "label": "Utensilios disponibles",
              "options": [
                { "value": "microwave", "label": "Microondas" },
                { "value": "basic_stove", "label": "Cocina básica (sartén/olla)" },
                { "value": "oven", "label": "Horno" },
                { "value": "robot", "label": "Robot (Thermomix, etc.)" },
                { "value": "airfryer", "label": "Airfryer" }
              ],
              "validation": { "required": true, "min_selected": 1 },
              "storage_key": "cook.equipment"
            }
          ]
        },
        {
          "section_id": "logistics",
          "title": "Logística y presupuesto",
          "questions": [
            {
              "id": "servings_default",
              "type": "number",
              "label": "Raciones por comida",
              "validation": { "required": true, "min": 1, "max": 8, "step": 1 },
              "default": 1,
              "storage_key": "plan.servings_default"
            },
            {
              "id": "batch_cooking",
              "type": "single_select",
              "label": "¿Batch cooking (cocinar y reutilizar)?",
              "options": [
                { "value": true, "label": "Sí, quiero cocinar menos veces" },
                { "value": false, "label": "No, prefiero comidas frescas" }
              ],
              "validation": { "required": true },
              "storage_key": "plan.batch_cooking"
            },
            {
              "id": "budget_level",
              "type": "single_select",
              "label": "Presupuesto semanal por persona",
              "options": [
                { "value": "low", "label": "Bajo (<30 €)" },
                { "value": "medium", "label": "Medio (30–60 €)" },
                { "value": "high", "label": "Alto (>60 €)" }
              ],
              "validation": { "required": true },
              "storage_key": "plan.budget_level"
            },
            {
              "id": "shopping_place",
              "type": "multi_select",
              "label": "¿Dónde compras?",
              "options": [
                { "value": "supermarket", "label": "Supermercado local" },
                { "value": "bio", "label": "Tienda bio/eco" },
                { "value": "online", "label": "Online (Amazon Fresh, Glovo...)" },
                { "value": "mixed", "label": "Mixto" }
              ],
              "validation": { "required": false },
              "storage_key": "plan.shopping_place"
            }
          ]
        },
        {
          "section_id": "taste_style",
          "title": "Gustos y estilo",
          "questions": [
            {
              "id": "favorite_cuisines",
              "type": "multi_select",
              "label": "Cocinas preferidas",
              "options": [
                { "value": "mediterranean", "label": "Mediterránea" },
                { "value": "asian", "label": "Asiática" },
                { "value": "mexican", "label": "Mexicana" },
                { "value": "indian", "label": "India" },
                { "value": "american", "label": "Americana" },
                { "value": "arabic", "label": "Árabe" },
                { "value": "international", "label": "Internacional" }
              ],
              "validation": { "required": false, "max_selected": 4 },
              "storage_key": "taste.cuisines"
            },
            {
              "id": "favorite_dishes",
              "type": "tags",
              "label": "Platos favoritos",
              "placeholder": "Ej: pasta, curry, poke, ensaladas",
              "validation": { "required": false, "max_items": 20, "max_item_length": 40 },
              "storage_key": "taste.favorite_dishes"
            },
            {
              "id": "preferred_flavors",
              "type": "multi_select",
              "label": "Sabores preferidos",
              "options": [
                { "value": "sweet", "label": "Dulce" },
                { "value": "salty", "label": "Salado" },
                { "value": "spicy", "label": "Picante" },
                { "value": "acid", "label": "Ácido/refrescante" }
              ],
              "validation": { "required": false },
              "storage_key": "taste.flavors_preferred"
            },
            {
              "id": "avoid_flavors",
              "type": "multi_select",
              "label": "Sabores a evitar",
              "options": [
                { "value": "spicy", "label": "Picante" },
                { "value": "bitter", "label": "Amargo" },
                { "value": "very_sweet", "label": "Muy dulce" }
              ],
              "validation": { "required": false },
              "storage_key": "taste.flavors_avoid"
            }
          ]
        },
        {
          "section_id": "delivery",
          "title": "Entrega del plan",
          "questions": [
            {
              "id": "meals_per_day",
              "type": "multi_select",
              "label": "Comidas por día",
              "options": [
                { "value": "breakfast", "label": "Desayuno" },
                { "value": "lunch", "label": "Comida" },
                { "value": "dinner", "label": "Cena" }
              ],
              "validation": { "required": true, "min_selected": 1, "max_selected": 3 },
              "default": ["breakfast", "lunch", "dinner"],
              "storage_key": "plan.meals_per_day"
            },
            {
              "id": "timezone",
              "type": "timezone",
              "label": "Zona horaria",
              "validation": { "required": true },
              "default": "Europe/Madrid",
              "storage_key": "delivery.timezone"
            },
            {
              "id": "email_day_of_week",
              "type": "single_select",
              "label": "Día de envío del menú",
              "options": [
                { "value": 1, "label": "Lunes" },
                { "value": 2, "label": "Martes" },
                { "value": 3, "label": "Miércoles" },
                { "value": 4, "label": "Jueves" },
                { "value": 5, "label": "Viernes" },
                { "value": 6, "label": "Sábado" },
                { "value": 0, "label": "Domingo" }
              ],
              "validation": { "required": true },
              "storage_key": "delivery.email_dow"
            },
            {
              "id": "email_hour",
              "type": "time",
              "label": "Hora de envío",
              "validation": { "required": true },
              "default": "08:00",
              "storage_key": "delivery.email_hour"
            },
            {
              "id": "delivery_formats",
              "type": "multi_select",
              "label": "Formato de entrega",
              "options": [
                { "value": "email", "label": "Email" },
                { "value": "pdf", "label": "PDF descargable" },
                { "value": "web", "label": "Ver en app/web" }
              ],
              "validation": { "required": true, "min_selected": 1 },
              "default": ["email", "web"],
              "storage_key": "delivery.formats"
            }
          ]
        },
        {
          "section_id": "consent_privacy",
          "title": "Consentimiento y privacidad",
          "questions": [
            {
              "id": "gdpr_consent",
              "type": "boolean",
              "label": "Consiento el tratamiento de mis datos para generar planes nutricionales.",
              "validation": { "required": true },
              "storage_key": "consent.gdpr"
            },
            {
              "id": "marketing_consent",
              "type": "boolean",
              "label": "Acepto recibir comunicaciones sobre mejoras y ofertas.",
              "validation": { "required": false },
              "default": false,
              "storage_key": "consent.marketing"
            }
          ]
        }
      ]
    }
  ]
}

export const getOnboardingForm = (): OnboardingForm => onboardingFormConfig.forms[0] 