#!/bin/bash

echo "🧹 Limpiando base de datos completamente..."

# Detener el servidor de desarrollo si está corriendo
echo "⏹️ Deteniendo servidor de desarrollo..."
pkill -f "next dev" || true

# Esperar un momento para que se cierre la conexión
sleep 2

# Limpiar todas las tablas
echo "🗑️ Limpiando todas las tablas..."
npx prisma db execute --stdin <<< "
-- Desactivar restricciones de clave foránea temporalmente
SET session_replication_role = replica;

-- Limpiar todas las tablas
TRUNCATE TABLE \"ShoppingListItem\" CASCADE;
TRUNCATE TABLE \"ShoppingList\" CASCADE;
TRUNCATE TABLE \"Meal\" CASCADE;
TRUNCATE TABLE \"WeeklyPlan\" CASCADE;
TRUNCATE TABLE \"Profile\" CASCADE;
TRUNCATE TABLE \"Account\" CASCADE;
TRUNCATE TABLE \"Session\" CASCADE;
TRUNCATE TABLE \"User\" CASCADE;

-- Reactivar restricciones de clave foránea
SET session_replication_role = DEFAULT;
"

if [ $? -eq 0 ]; then
    echo "✅ Base de datos limpiada exitosamente"
else
    echo "❌ Error limpiando la base de datos"
    exit 1
fi

# Resetear los contadores de ID (opcional, solo si usas serial)
echo "🔄 Reseteando contadores de ID..."
npx prisma db execute --stdin <<< "
ALTER SEQUENCE \"User_id_seq\" RESTART WITH 1;
ALTER SEQUENCE \"Profile_id_seq\" RESTART WITH 1;
ALTER SEQUENCE \"WeeklyPlan_id_seq\" RESTART WITH 1;
ALTER SEQUENCE \"Meal_id_seq\" RESTART WITH 1;
ALTER SEQUENCE \"ShoppingList_id_seq\" RESTART WITH 1;
ALTER SEQUENCE \"ShoppingListItem_id_seq\" RESTART WITH 1;
" 2>/dev/null || echo "ℹ️ Los contadores de ID no se pudieron resetear (normal en algunas configuraciones)"

echo "🧪 Base de datos lista para pruebas limpias!"
echo ""
echo "📋 Para continuar:"
echo "1. Ejecuta: npm run dev"
echo "2. Ve a: http://localhost:3000"
echo "3. Crea un nuevo usuario o inicia sesión"
echo "4. Completa el onboarding"
echo "5. ¡Prueba la generación de planes personalizados!" 