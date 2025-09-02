# 🥗 VitaMenuAI - MVP

**Plataforma de menús semanales personalizados con IA, recetas y lista de compra**

## 📋 Descripción

VitaMenuAI es una plataforma que genera menús semanales personalizados utilizando inteligencia artificial, proporcionando recetas detalladas y listas de compra organizadas. Los usuarios reciben sus planes nutricionales por email en el día y hora elegidos.

## 🚀 Estado Actual del MVP

### ✅ **Completado**

#### **1. Configuración del Proyecto**
- ✅ Next.js 15 con App Router
- ✅ TypeScript configurado
- ✅ Tailwind CSS v3 funcionando correctamente
- ✅ Estructura de carpetas organizada
- ✅ Componentes UI básicos

#### **2. Páginas de Autenticación**
- ✅ `/auth/signin` - Página de inicio de sesión
- ✅ `/auth/signup` - Página de registro
- ✅ Diseño moderno y responsive

#### **3. Layout de la Aplicación**
- ✅ Header con navegación
- ✅ Sidebar con menú principal
- ✅ Layout responsive

#### **4. Páginas Principales**
- ✅ `/dashboard` - Dashboard con estadísticas y resumen del plan
- ✅ `/onboarding` - Formulario de 5 pasos para completar perfil
- ✅ `/plan` - Vista detallada del plan nutricional semanal
- ✅ `/recipes` - Catálogo de recetas con filtros
- ✅ `/shopping-list` - Lista de compra organizada por categorías
- ✅ `/settings` - Configuración con pestañas (perfil, preferencias, notificaciones, privacidad)

#### **5. Componentes UI**
- ✅ Button component con variantes
- ✅ Layouts y navegación
- ✅ Formularios y controles

#### **6. Estructura de Datos**
- ✅ Schemas de Zod para validación
- ✅ Modelos de Prisma para base de datos
- ✅ Servicios de IA mock
- ✅ Servicios de cálculo de macros

## 🔄 **Pendiente para completar el MVP**

### **FASE 1: Base de Datos y Autenticación**
- ✅ Configurar PostgreSQL (Docker)
- ✅ Implementar NextAuth.js con Google OAuth
- ✅ Middleware de protección de rutas
- 🔄 Conectar formularios con base de datos

### **FASE 2: Servicios Backend**
- ✅ Server Actions para formularios
- ✅ Integración con DeepSeek AI
- ✅ Generación real de planes nutricionales
- ✅ Generación de recetas personalizadas con IA

### **FASE 3: Sistema de Emails**
- 🔄 Integrar Resend
- 🔄 Templates de email con React
- 🔄 Programación de envíos (Vercel Cron + QStash)

## 🏗️ Arquitectura

### **Stack Tecnológico**
- **Frontend**: Next.js 15 (App Router), React Server Components, TypeScript
- **Styling**: TailwindCSS v3, Radix UI, `cva`, `clsx`, `tailwind-merge`
- **Base de Datos**: PostgreSQL con Prisma ORM (Docker)
- **Autenticación**: NextAuth.js
- **IA**: DeepSeek AI API (con fallback a mock inteligente)
- **Emails**: Resend
- **Programación**: Vercel Cron + Upstash QStash
- **Despliegue**: Vercel

### **Estructura de Carpetas**
```
vitamenuai/
├── src/
│   ├── app/
│   │   ├── (auth)/           # Páginas de autenticación
│   │   ├── (app)/            # Páginas de la aplicación
│   │   ├── (marketing)/      # Páginas de marketing
│   │   └── api/              # API routes
│   ├── components/
│   │   ├── ui/               # Componentes base
│   │   └── forms/            # Componentes de formularios
│   ├── lib/                  # Utilidades y configuración
│   ├── schemas/              # Schemas de Zod
│   └── server/               # Servicios del servidor
├── prisma/                   # Modelos y migraciones
└── public/                   # Archivos estáticos
```

## 📊 Datos Hardcodeados Actualmente

### **Dashboard (`/dashboard`)**
```typescript
// HARDCODEADO - Debería venir de BD:
- Calorías objetivo: 2,100
- Recetas generadas: 21
- Listas de compra: 3
- Días activo: 14
- Plan semanal (comidas por día)
- Próximas comidas
- Estadísticas nutricionales
```

### **Plan Nutricional (`/plan`)**
```typescript
// HARDCODEADO - Debería venir de BD:
- Fechas de la semana
- Comidas por día (desayuno, almuerzo, cena)
- Calorías, proteínas, carbohidratos, grasas
- Nombres de recetas
- Información nutricional detallada
```

### **Lista de Compra (`/shopping-list`)**
```typescript
// HARDCODEADO - Debería venir de BD:
- Categorías de productos
- Ingredientes específicos
- Cantidades y precios
- Estado de compra (checked/unchecked)
```

### **Recetas (`/recipes`)**
```typescript
// HARDCODEADO - Debería venir de BD:
- Lista de recetas
- Información nutricional
- Categorías y etiquetas
- Dificultad y tiempo de preparación
- Imágenes (actualmente placeholders)
```

### **Configuración (`/settings`)**
```typescript
// HARDCODEADO - Debería venir de BD:
- Datos del perfil del usuario
- Preferencias dietéticas
- Configuración de notificaciones
- Alergias e intolerancias
```

## 🚧 Funcionalidades Pendientes

### **1. Autenticación y Autorización**
- ✅ NextAuth.js con Google OAuth
- ✅ Autenticación por email/password
- ✅ Middleware de protección de rutas
- ✅ Sesiones de usuario
- ✅ Redirección automática según estado de auth

### **2. Base de Datos y Modelos**
- ✅ Configuración de PostgreSQL (Docker)
- ✅ Migraciones de Prisma
- ✅ Seeders de datos iniciales
- ✅ Relaciones entre modelos
- ✅ Queries optimizadas

### **3. Servicios de IA**
- ✅ Integración con DeepSeek AI
- ✅ Generación de planes nutricionales
- ✅ Generación de recetas personalizadas con IA
- ✅ Cálculo de macros basado en perfil
- ✅ Recomendaciones inteligentes

### **4. Sistema de Emails**
- [ ] Integración con Resend
- [ ] Templates de email con React
- [ ] Programación de envíos (Vercel Cron + QStash)
- [ ] Notificaciones automáticas
- [ ] Confirmaciones de registro

### **5. Server Actions y API Routes**
- [ ] Crear/actualizar perfil de usuario
- [ ] Generar planes nutricionales
- [ ] Guardar preferencias
- [ ] Manejo de formularios
- [ ] Validación de datos

## 🎯 Plan de Implementación Prioritario

### **FASE 1: Base de Datos y Autenticación**
1. **Configurar PostgreSQL**
   ```bash
   # Instalar y configurar PostgreSQL
   # Crear base de datos
   # Configurar variables de entorno
   ```

2. **Implementar NextAuth.js**
   ```typescript
   // src/lib/auth.ts - Configuración completa
   // src/app/api/auth/[...nextauth]/route.ts - Rutas de auth
   // Middleware para protección de rutas
   ```

3. **Conectar con Base de Datos**
   ```bash
   # Ejecutar migraciones de Prisma
   npx prisma migrate dev
   npx prisma generate
   npx prisma db seed
   ```

### **FASE 2: Servicios Backend**
1. **Server Actions para formularios**
   ```typescript
   // src/app/actions/user.ts
   // src/app/actions/plan.ts
   // src/app/actions/recipes.ts
   ```

2. **Servicios de IA**
   ```typescript
   // src/server/services/ai.ts - Integración real
   // src/server/services/planGenerator.ts
   // src/server/services/recipeGenerator.ts
   ```

### **FASE 3: Integración Frontend-Backend**
1. **Conectar formularios con Server Actions**
2. **Implementar estado global (opcional)**
3. **Manejo de errores y loading states**
4. **Validación en tiempo real**

### **FASE 4: Sistema de Emails**
1. **Configurar Resend**
2. **Crear templates de email**
3. **Implementar programación de envíos**
4. **Notificaciones automáticas**

## 🔧 Configuración Requerida

### **Variables de Entorno**
```env
# .env.local - AGREGAR:
DATABASE_URL="postgresql://..."
NEXTAUTH_SECRET="..."
NEXTAUTH_URL="http://localhost:3000"
GOOGLE_CLIENT_ID="..."
GOOGLE_CLIENT_SECRET="..."
DEEPSEEK_API_KEY="..."  # Para recetas únicas con IA
RESEND_API_KEY="..."
QSTASH_TOKEN="..."
```

### **Dependencias a Instalar**
```bash
# Autenticación
npm install next-auth

# Base de datos
npm install @prisma/client
npm install -D prisma

# IA (opcional - para recetas únicas)
# El sistema funciona sin API key usando recetas variadas predefinidas

# Emails
npm install resend

# Programación
npm install @upstash/qstash
```

## 📁 Archivos que Necesitan Modificación

### **1. Archivos de Configuración**
- [ ] `src/lib/auth.ts` - Configuración completa de NextAuth
- [ ] `src/middleware.ts` - Protección de rutas
- [ ] `prisma/schema.prisma` - Modelos completos

### **2. Server Actions**
- [ ] `src/app/actions/user.ts`
- [ ] `src/app/actions/plan.ts`
- [ ] `src/app/actions/recipes.ts`
- [ ] `src/app/actions/shopping.ts`

### **3. Servicios**
- [ ] `src/server/services/ai.ts` - Integración real
- [ ] `src/server/services/email.ts` - Sistema de emails
- [ ] `src/server/services/planGenerator.ts`

## 🔄 Flujo de Datos Completo

```mermaid
graph TD
    A[Usuario] --> B[Autenticación]
    B --> C[Perfil en BD]
    C --> D[Preferencias]
    D --> E[IA Service]
    E --> F[Generar Plan]
    F --> G[Plan en BD]
    G --> H[Generar Recetas]
    H --> I[Recetas en BD]
    I --> J[Generar Lista Compra]
    J --> K[Lista en BD]
    K --> L[Email Service]
    L --> M[Enviar Email]
```

## 🚀 Instalación y Desarrollo

### **Requisitos Previos**
- Node.js 18+
- Docker y Docker Compose
- Cuenta de Google OAuth (opcional para desarrollo)
- API Key de OpenAI (opcional para desarrollo)
- Cuenta de Resend (opcional para desarrollo)

### **Instalación**

#### **Opción 1: Configuración Automática (Recomendado)**
```bash
# Clonar repositorio
git clone <repository-url>
cd vitamenuai

# Ejecutar script de configuración automática
./scripts/setup-dev.sh
```

#### **Opción 2: Configuración Manual**
```bash
# Clonar repositorio
git clone <repository-url>
cd vitamenuai

# Instalar dependencias
npm install

# Configurar variables de entorno
cp env.example .env.local
# Editar .env.local con tus credenciales

# Levantar servicios con Docker
docker compose up -d postgres

# Configurar base de datos
npx prisma migrate dev
npx prisma generate

# Ejecutar seed
npm run db:seed

# Ejecutar en desarrollo
npm run dev
```

**📖 Ver [DOCKER.md](DOCKER.md) para documentación completa de Docker**

### **Scripts Disponibles**
```bash
npm run dev          # Servidor de desarrollo
npm run build        # Build de producción
npm run start        # Servidor de producción
npm run lint         # Linting
npm run type-check   # Verificación de tipos
```

## 📝 Notas de Desarrollo

### **Convenciones de Código**
- **Componentes**: PascalCase, archivos `.tsx`
- **Utilidades**: camelCase, archivos `.ts`
- **Schemas**: camelCase, archivos `.ts`
- **Servicios**: camelCase, archivos `.ts`

### **Patrones de Diseño**
- **Server Components**: Para páginas estáticas
- **Client Components**: Para interactividad
- **Server Actions**: Para operaciones de datos
- **Route Handlers**: Para APIs REST

### **Seguridad**
- Validación con Zod en todos los inputs
- CSRF protection en formularios
- Rate limiting en APIs
- Sanitización de datos

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 📞 Contacto

- **Desarrollador**: [Tu Nombre]
- **Email**: [tu-email@ejemplo.com]
- **Proyecto**: [https://github.com/usuario/vitamenuai](https://github.com/usuario/vitamenuai)

---

**Estado del Proyecto**: 🟢 En Desarrollo (MVP 90% completado)

## 🆕 **NUEVO: Integración con DeepSeek AI**

VitaMenuAI ahora incluye **integración completa con IA real** para generar recetas únicas y personalizadas:

- 🤖 **Recetas generadas por IA**: Únicas para cada usuario y día
- 🔄 **Fallback inteligente**: Sistema mock variado si no hay API key
- 📊 **Personalización completa**: Respeta alergias, preferencias y restricciones
- ⚡ **Doble modo**: IA real (2-5s) o Mock instantáneo

**Ver [AI_INTEGRATION.md](./AI_INTEGRATION.md) para configuración completa.**
