#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"

echo "🔧 Instalando Husky hooks..."

# Verificar si Husky está instalado
if ! command -v husky &> /dev/null; then
    echo "❌ Husky no está instalado. Instalando..."
    npm install -g husky
fi

# Instalar hooks
husky install

echo "✅ Husky hooks instalados correctamente"
echo "📋 Hooks disponibles:"
echo "  - pre-commit: Linting, type checking y formateo"
echo ""
echo "🔄 Para desinstalar: npm uninstall husky" 