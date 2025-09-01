#!/bin/bash

echo "🚀 Configurando entorno de desarrollo para VitaMenuAI..."

# Verificar si Docker está instalado
if ! command -v docker &> /dev/null; then
    echo "❌ Docker no está instalado. Por favor instala Docker primero."
    exit 1
fi

if ! command -v docker compose &> /dev/null; then
    echo "❌ Docker Compose no está instalado. Por favor instala Docker Compose primero."
    exit 1
fi

echo "✅ Docker y Docker Compose están instalados"

# Crear archivo .env.local si no existe
if [ ! -f .env.local ]; then
    echo "📝 Creando archivo .env.local..."
    cp env.example .env.local
    echo "⚠️  IMPORTANTE: Edita .env.local con tus credenciales reales antes de continuar"
    echo "   - GOOGLE_CLIENT_ID y GOOGLE_CLIENT_SECRET para OAuth"
    echo "   - NEXTAUTH_SECRET (puedes usar: openssl rand -base64 32)"
    echo "   - Otras API keys según necesites"
    read -p "¿Has editado .env.local? (y/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "❌ Por favor edita .env.local primero"
        exit 1
    fi
fi

# Levantar servicios con Docker Compose
echo "🐳 Levantando servicios con Docker Compose..."
docker compose up -d postgres

# Esperar a que PostgreSQL esté listo
echo "⏳ Esperando a que PostgreSQL esté listo..."
until docker compose exec -T postgres pg_isready -U vitamenuai_user -d vitamenuai_dev; do
    echo "⏳ PostgreSQL aún no está listo..."
    sleep 2
done

echo "✅ PostgreSQL está listo"

# Instalar dependencias de Node.js
echo "📦 Instalando dependencias de Node.js..."
npm install

# Generar cliente de Prisma
echo "🔧 Generando cliente de Prisma..."
npx prisma generate

# Ejecutar migraciones
echo "🗄️ Ejecutando migraciones de la base de datos..."
npx prisma migrate dev

# Ejecutar seed
echo "🌱 Ejecutando seed de la base de datos..."
npm run db:seed

echo "🎉 ¡Entorno de desarrollo configurado exitosamente!"
echo ""
echo "📋 Próximos pasos:"
echo "1. La aplicación estará disponible en: http://localhost:3000"
echo "2. PostgreSQL estará disponible en: localhost:5432"
echo "3. Usuario de prueba: test@vitamenuai.com"
echo ""
echo "🚀 Para iniciar la aplicación:"
echo "   npm run dev"
echo ""
echo "🛑 Para detener PostgreSQL:"
echo "   docker compose down"
echo ""
echo "🔄 Para reiniciar PostgreSQL:"
echo "   docker compose restart postgres" 