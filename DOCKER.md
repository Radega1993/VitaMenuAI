# 🐳 Docker y Entorno de Desarrollo

Este documento explica cómo configurar y usar Docker para el desarrollo de VitaMenuAI.

## 📋 Prerrequisitos

- [Docker](https://docs.docker.com/get-docker/) (versión 20.10+)
- [Docker Compose](https://docs.docker.com/compose/install/) (versión 2.0+)
- [Node.js](https://nodejs.org/) (versión 18+)
- [npm](https://www.npmjs.com/) (versión 8+)

## 🚀 Configuración Rápida

### 1. Configuración Automática (Recomendado)

```bash
# Ejecutar el script de configuración automática
./scripts/setup-dev.sh
```

Este script:
- ✅ Verifica que Docker esté instalado
- ✅ Crea el archivo `.env.local` desde `env.example`
- ✅ Levanta PostgreSQL con Docker Compose
- ✅ Instala dependencias de Node.js
- ✅ Ejecuta migraciones de Prisma
- ✅ Ejecuta el seed de la base de datos

### 2. Configuración Manual

Si prefieres configurar paso a paso:

```bash
# 1. Copiar variables de entorno
cp env.example .env.local

# 2. Editar .env.local con tus credenciales
nano .env.local

# 3. Levantar servicios
docker compose up -d postgres

# 4. Instalar dependencias
npm install

# 5. Generar cliente de Prisma
npx prisma generate

# 6. Ejecutar migraciones
npx prisma migrate dev

# 7. Ejecutar seed
npm run db:seed
```

## 🐳 Servicios Docker

### PostgreSQL
- **Puerto**: 5432
- **Base de datos**: `vitamenuai_dev`
- **Usuario**: `vitamenuai_user`
- **Contraseña**: `vitamenuai_password`
- **Volumen**: `postgres_data`

## 📁 Estructura de Archivos Docker

```
vitamenuai/
├── docker-compose.yml         # Orquestación de servicios
├── prisma/
│   └── init.sql              # Script de inicialización de PostgreSQL
└── scripts/
    └── setup-dev.sh          # Script de configuración automática
```

## 🔧 Comandos Útiles

### Gestión de Servicios

```bash
# Levantar PostgreSQL
docker compose up -d

# Levantar solo PostgreSQL
docker compose up -d postgres

# Ver logs de PostgreSQL
docker compose logs postgres

# Detener servicios
docker compose down

# Detener y eliminar volúmenes
docker compose down -v

# Reiniciar PostgreSQL
docker compose restart postgres
```

### Base de Datos

```bash
# Conectar a PostgreSQL
docker compose exec postgres psql -U vitamenuai_user -d vitamenuai_dev

# Ver logs de PostgreSQL
docker compose logs postgres

# Ejecutar migraciones
npm run db:migrate

# Ejecutar seed
npm run db:seed

# Abrir Prisma Studio
npm run db:studio
```

### Desarrollo

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Build de producción
npm run build

# Linting
npm run lint

# Tests
npm run test
```

## 🔒 Variables de Entorno

### Requeridas para Desarrollo

```env
# Base de datos (configurado automáticamente por Docker)
DATABASE_URL="postgresql://vitamenuai_user:vitamenuai_password@localhost:5432/vitamenuai_dev"

# NextAuth.js
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="tu-secret-key-aqui"

# Google OAuth (opcional para desarrollo)
GOOGLE_CLIENT_ID="tu-google-client-id"
GOOGLE_CLIENT_SECRET="tu-google-client-secret"
```

### Opcionales para Funcionalidades Completas

```env
# OpenAI (para generación de planes)
OPENAI_API_KEY="tu-openai-api-key"

# Resend (para emails)
RESEND_API_KEY="tu-resend-api-key"

# QStash (para programación)
QSTASH_TOKEN="tu-qstash-token"
```

## 🚨 Solución de Problemas

### PostgreSQL no se conecta

```bash
# Verificar que el servicio esté corriendo
docker compose ps

# Ver logs de PostgreSQL
docker compose logs postgres

# Reiniciar PostgreSQL
docker compose restart postgres

# Verificar conectividad
docker compose exec postgres pg_isready -U vitamenuai_user
```

### Puerto ya en uso

```bash
# Ver qué está usando el puerto
sudo lsof -i :5432

# Cambiar puertos en docker-compose.yml si es necesario
ports:
  - "5433:5432"  # Usar puerto 5433 en lugar de 5432
```

### Problemas de permisos

```bash
# Dar permisos al script
chmod +x scripts/setup-dev.sh

# Si hay problemas con volúmenes Docker
sudo chown -R $USER:$USER .
```

### Limpiar todo y empezar de nuevo

```bash
# Detener y eliminar todo
docker compose down -v
docker system prune -f

# Eliminar node_modules
rm -rf node_modules package-lock.json

# Volver a ejecutar setup
./scripts/setup-dev.sh
```

## 📊 Monitoreo

### Ver uso de recursos

```bash
# Estadísticas de contenedores
docker stats

# Uso de volúmenes
docker volume ls
docker volume inspect vitamenuai_postgres_data
```

### Logs en tiempo real

```bash
# Seguir logs de PostgreSQL
docker compose logs -f postgres
```

## 🔄 Actualizaciones

### Actualizar imagen de PostgreSQL

```bash
# Actualizar a la última versión
docker compose pull postgres
docker compose up -d postgres
```

## 🎯 Próximos Pasos

1. **Configurar Google OAuth** para autenticación completa
2. **Integrar OpenAI** para generación de planes nutricionales
3. **Configurar Resend** para sistema de emails
4. **Implementar QStash** para programación de tareas
5. **Configurar Stripe** para suscripciones

## 📞 Soporte

Si tienes problemas con Docker:

1. Verifica que Docker esté corriendo: `docker --version`
2. Revisa los logs: `docker compose logs`
3. Consulta la documentación oficial de Docker
4. Abre un issue en el repositorio del proyecto 