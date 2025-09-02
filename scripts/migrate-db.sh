#!/bin/bash

# Script para migrar la base de datos con los nuevos campos del plan semanal
# Ejecutar después de actualizar el schema de Prisma

echo "🚀 Iniciando migración de base de datos..."

# Verificar que estamos en el directorio correcto
if [ ! -f "package.json" ]; then
    echo "❌ Error: No se encontró package.json. Ejecuta este script desde la raíz del proyecto."
    exit 1
fi

# Verificar que Prisma esté instalado
if ! command -v npx &> /dev/null; then
    echo "❌ Error: npx no está disponible. Instala Node.js primero."
    exit 1
fi

echo "📦 Verificando dependencias..."

# Instalar dependencias si es necesario
if [ ! -d "node_modules" ]; then
    echo "📥 Instalando dependencias..."
    npm install
fi

echo "🗄️ Generando cliente de Prisma..."
npx prisma generate

echo "🔄 Ejecutando migraciones..."
npx prisma migrate dev --name "add_weekly_plan_v2_fields"

echo "🌱 Ejecutando seed de datos..."
npm run db:seed

echo "✅ Migración completada exitosamente!"
echo ""
echo "📋 Resumen de cambios:"
echo "  - Agregados campos para formato V2 de planes semanales"
echo "  - Agregados campos para recetas en formato V2"
echo "  - Mantenida compatibilidad con formato anterior"
echo ""
echo "🚀 Tu base de datos está lista para usar el nuevo sistema de IA!" 