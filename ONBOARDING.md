# 🚀 Sistema de Onboarding - VitaMenuAI

## 📋 Descripción

El sistema de onboarding de VitaMenuAI es un asistente inteligente que guía a los usuarios a través de un cuestionario completo para crear su perfil nutricional personalizado. El sistema está diseñado para ser dinámico, extensible y fácil de mantener.

## 🏗️ Arquitectura

### **Componentes Principales**

1. **`DynamicForm`** - Componente principal que renderiza formularios dinámicos
2. **`OnboardingGuard`** - Protege rutas y redirige al onboarding si no está completo
3. **`OnboardingRedirect`** - Previene acceso al onboarding si ya está completo
4. **`useOnboarding`** - Hook personalizado para verificar el estado del onboarding

### **Flujo de Datos**

```mermaid
graph TD
    A[Usuario Autenticado] --> B{¿Onboarding Completo?}
    B -->|No| C[Redirigir a /onboarding]
    B -->|Sí| D[Acceso a la App]
    C --> E[Formulario Dinámico]
    E --> F[Validación en Tiempo Real]
    F --> G[Enviar a API]
    G --> H[Guardar en BD]
    H --> I[Redirigir a Dashboard]
```

## 📝 Configuración del Formulario

### **Estructura del JSON de Configuración**

```typescript
interface OnboardingForm {
  form_id: string
  title: string
  sections: OnboardingSection[]
}

interface OnboardingSection {
  section_id: string
  title: string
  questions: OnboardingQuestion[]
}

interface OnboardingQuestion {
  id: string
  type: string
  label: string
  validation?: ValidationRules
  options?: Array<{ value: any; label: string }>
  show_if?: ConditionalLogic
  storage_key: string
}
```

### **Tipos de Preguntas Soportados**

- **`text`** - Campo de texto simple
- **`text_multiline`** - Área de texto multilínea
- **`number`** - Campo numérico con validaciones
- **`date`** - Selector de fecha
- **`time`** - Selector de hora
- **`timezone`** - Selector de zona horaria
- **`single_select`** - Selección única
- **`multi_select`** - Selección múltiple
- **`boolean`** - Checkbox
- **`tags`** - Sistema de etiquetas

### **Validaciones Disponibles**

```typescript
interface ValidationRules {
  required?: boolean
  min?: number | string
  max?: number | string
  step?: number
  max_length?: number
  max_selected?: number
  min_selected?: number
  max_items?: number
  max_item_length?: number
}
```

### **Lógica Condicional**

```typescript
interface ConditionalLogic {
  question_id: string
  operator: 'equals' | 'includes'
  value: any
}
```

## 🔧 Implementación

### **1. Configuración del Formulario**

El formulario se define en `src/lib/onboarding-config.ts`:

```typescript
export const onboardingFormConfig: { forms: OnboardingForm[] } = {
  forms: [
    {
      form_id: "onboarding_v1",
      title: "Cuestionario inicial",
      sections: [
        // ... secciones del formulario
      ]
    }
  ]
}
```

### **2. Uso del Componente**

```tsx
import { DynamicForm } from '@/components/forms/DynamicForm'
import { getOnboardingForm } from '@/lib/onboarding-config'

export default function OnboardingPage() {
  const formDefinition = getOnboardingForm()
  
  const handleSubmit = async (formData: Record<string, any>) => {
    // Lógica de envío
  }

  return (
    <DynamicForm
      formDefinition={formDefinition}
      onSubmit={handleSubmit}
      initialData={{}}
    />
  )
}
```

### **3. Protección de Rutas**

```tsx
// En el layout principal
import { OnboardingGuard } from '@/components/auth/OnboardingGuard'

export default function AppLayout({ children }) {
  return (
    <div>
      <Header />
      <OnboardingGuard>
        <main>{children}</main>
      </OnboardingGuard>
    </div>
  )
}
```

## 🗄️ Base de Datos

### **Modelo Profile**

El onboarding actualiza el modelo `Profile` en Prisma:

```prisma
model Profile {
  // Datos personales
  birthdate      DateTime?
  sex            String?
  heightCm       Int?
  weightKg       Float?
  targetWeightKg Float?
  activityLevel  String?
  
  // Objetivos
  primaryGoal    String?
  medicalNotes   String?
  secondaryGoals String[]
  
  // Preferencias dietéticas
  dietStyle      String?
  allergies      String[]
  exclusions     String[]
  
  // ... más campos
}
```

### **API Endpoints**

- **`GET /api/user/onboarding-status`** - Verifica estado del onboarding
- **`POST /api/user/onboarding`** - Guarda datos del onboarding

## 🎨 Personalización

### **Agregar Nuevas Preguntas**

1. **Definir en la configuración:**
```typescript
{
  id: "nueva_pregunta",
  type: "text",
  label: "¿Cuál es tu pregunta?",
  validation: { required: true },
  storage_key: "profile.nueva_pregunta"
}
```

2. **Agregar al modelo de BD:**
```prisma
model Profile {
  // ... campos existentes
  nuevaPregunta String?
}
```

3. **Actualizar la API:**
```typescript
const profileData = {
  // ... campos existentes
  nuevaPregunta: formData['profile.nueva_pregunta'] || null,
}
```

### **Agregar Nuevos Tipos de Pregunta**

1. **Extender la interfaz:**
```typescript
interface OnboardingQuestion {
  // ... campos existentes
  type: 'text' | 'number' | 'custom_type'
}
```

2. **Implementar en DynamicForm:**
```typescript
case 'custom_type':
  return <CustomComponent question={question} />
```

## 🚀 Características Avanzadas

### **Validación en Tiempo Real**

- Los errores se muestran inmediatamente
- Se limpian automáticamente al corregir
- Validación por sección antes de avanzar

### **Lógica Condicional**

- Preguntas que aparecen/desaparecen según respuestas
- Operadores: `equals`, `includes`
- Soporte para arrays y valores simples

### **Progreso Visual**

- Barra de progreso por sección
- Indicador de porcentaje completado
- Navegación entre secciones

### **Datos por Defecto**

- Valores predefinidos para campos comunes
- Configuración automática de zona horaria
- Opciones sensatas para preferencias

## 🔒 Seguridad

### **Validación del Lado del Cliente**

- Todas las preguntas se validan antes del envío
- Prevención de datos malformados
- Sanitización de inputs

### **Validación del Lado del Servidor**

- Verificación de autenticación
- Validación de tipos de datos
- Prevención de inyección SQL

### **Protección de Rutas**

- Middleware de autenticación
- Verificación de estado del onboarding
- Redirecciones automáticas

## 🧪 Testing

### **Componentes a Probar**

- `DynamicForm` - Renderizado y validación
- `OnboardingGuard` - Lógica de protección
- `useOnboarding` - Estado y efectos
- APIs - Endpoints de onboarding

### **Casos de Prueba**

- Usuario sin onboarding → Redirigir a onboarding
- Usuario con onboarding → Acceso normal
- Validación de campos requeridos
- Lógica condicional de preguntas
- Envío exitoso del formulario

## 📱 Responsive Design

- **Mobile First** - Optimizado para dispositivos móviles
- **Grid Adaptativo** - Layouts que se ajustan al contenido
- **Touch Friendly** - Controles optimizados para touch
- **Accesibilidad** - Labels, ARIA, navegación por teclado

## 🚀 Futuras Mejoras

### **Funcionalidades Planificadas**

- [ ] Guardado automático del progreso
- [ ] Múltiples idiomas
- [ ] Temas visuales personalizables
- [ ] Integración con IA para sugerencias
- [ ] Exportación de datos del perfil

### **Optimizaciones Técnicas**

- [ ] Lazy loading de secciones
- [ ] Cache de respuestas del usuario
- [ ] Validación offline
- [ ] Sincronización automática

## 📚 Recursos

- **Documentación de Prisma:** https://www.prisma.io/docs
- **Next.js App Router:** https://nextjs.org/docs/app
- **React Hooks:** https://react.dev/reference/react/hooks
- **TypeScript:** https://www.typescriptlang.org/docs

---

**Estado del Sistema**: 🟢 Completamente funcional y listo para producción 