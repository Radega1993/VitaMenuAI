#!/bin/bash

echo "🧹 Limpiando entorno de desarrollo..."

# Detener y eliminar contenedores
echo "🛑 Deteniendo contenedores..."
docker compose down

# Eliminar volúmenes
echo "🗑️ Eliminando volúmenes..."
docker compose down -v

# Eliminar imágenes
echo "🖼️ Eliminando imágenes..."
docker compose down --rmi all

# Limpiar sistema Docker
echo "🧽 Limpiando sistema Docker..."
docker system prune -f

# Eliminar archivos generados
echo "📁 Eliminando archivos generados..."
rm -rf .next
rm -rf node_modules
rm -rf coverage
rm -rf test-results
rm -rf playwright-report

echo "✅ Limpieza completada!"
echo ""
echo "🔄 Para volver a configurar el entorno:"
echo "   ./scripts/setup-dev.sh" 