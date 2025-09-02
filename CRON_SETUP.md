# Configuración del Cron Job para Generación Automática de Planes

## 🕐 Descripción

El sistema incluye un cron job que genera automáticamente planes nutricionales semanales para todos los usuarios registrados. Este cron job se ejecuta cada lunes a las 6:00 AM.

## ⚙️ Configuración

### 1. Variables de Entorno

Agrega la siguiente variable a tu archivo `.env.local`:

```env
CRON_SECRET="tu-clave-secreta-aqui"
```

**⚠️ Importante**: Usa una clave secreta fuerte y única para este cron job.

### 2. Configuración de Vercel

El archivo `vercel.json` ya está configurado con:

```json
{
  "crons": [
    {
      "path": "/api/cron/generate-plans",
      "schedule": "0 6 * * 1"
    }
  ]
}
```

**Explicación del schedule**:
- `0` - Minuto (0-59)
- `6` - Hora (0-23) - 6:00 AM
- `*` - Día del mes (1-31) - cualquier día
- `*` - Mes (1-12) - cualquier mes
- `1` - Día de la semana (0-6, donde 0 es domingo) - lunes

### 3. Despliegue

1. **Commit y push** de los cambios:
   ```bash
   git add .
   git commit -m "Add cron job for automatic plan generation"
   git push
   ```

2. **Vercel automáticamente detectará** el archivo `vercel.json` y configurará el cron job.

3. **Verificar en Vercel Dashboard**:
   - Ve a tu proyecto en Vercel
   - Navega a la pestaña "Functions"
   - Deberías ver el cron job listado

## 🔒 Seguridad

### Autenticación del Cron Job

El cron job verifica que la solicitud sea legítima usando el header `Authorization`:

```typescript
function isValidCronRequest(request: NextRequest): boolean {
  const authHeader = request.headers.get('authorization')
  return authHeader === `Bearer ${process.env.CRON_SECRET}`
}
```

### Headers Requeridos

Vercel automáticamente incluye el header de autorización cuando ejecuta el cron job:

```
Authorization: Bearer tu-clave-secreta-aqui
```

## 📊 Funcionamiento

### 1. Ejecución Automática
- **Cuándo**: Cada lunes a las 6:00 AM
- **Qué hace**: Verifica todos los usuarios registrados
- **Resultado**: Genera planes para usuarios que no tienen plan de la semana actual

### 2. Proceso de Generación
1. **Obtiene usuarios** con perfiles completos
2. **Verifica** si ya tienen plan para la semana actual
3. **Genera plan** usando IA (DeepSeek) si es necesario
4. **Guarda** en base de datos
5. **Genera** lista de compra automáticamente

### 3. Logs y Monitoreo
El cron job genera logs detallados:
- Usuarios procesados
- Planes generados exitosamente
- Errores encontrados
- Estadísticas de ejecución

## 🧪 Testing

### 1. Ejecución Manual
Puedes probar el cron job manualmente:

```bash
curl -X GET "https://tu-dominio.vercel.app/api/cron/generate-plans" \
  -H "Authorization: Bearer tu-clave-secreta-aqui"
```

### 2. Verificar Logs
Los logs aparecen en:
- **Vercel Dashboard** → Functions → Logs
- **Console del navegador** (si ejecutas desde el frontend)

### 3. Verificar Base de Datos
Después de la ejecución, verifica que se hayan creado:
- Nuevos planes semanales
- Comidas asociadas
- Listas de compra

## 🚨 Troubleshooting

### Problema: Cron job no se ejecuta
**Solución**:
1. Verifica que `vercel.json` esté en la raíz del proyecto
2. Asegúrate de que el cron job esté desplegado en Vercel
3. Verifica los logs en Vercel Dashboard

### Problema: Error de autorización
**Solución**:
1. Verifica que `CRON_SECRET` esté configurado en Vercel
2. Asegúrate de que la clave coincida en `.env.local` y Vercel

### Problema: Planes no se generan
**Solución**:
1. Verifica que los usuarios tengan perfiles completos
2. Revisa que `DEEPSEEK_API_KEY` esté configurada
3. Revisa los logs de error en la consola

## 📈 Monitoreo y Métricas

### Métricas Disponibles
- **Total de usuarios** procesados
- **Planes generados** exitosamente
- **Errores** encontrados
- **Tiempo de ejecución**
- **Uso de tokens** de IA

### Alertas Recomendadas
1. **Fallos del cron job** (errores HTTP 5xx)
2. **Tiempo de ejecución** excesivo (>5 minutos)
3. **Tasa de error** alta (>10%)
4. **Uso de tokens** de IA excesivo

## 🔄 Personalización

### Cambiar Horario
Modifica el `schedule` en `vercel.json`:

```json
{
  "crons": [
    {
      "path": "/api/cron/generate-plans",
      "schedule": "0 8 * * 1"  // Lunes a las 8:00 AM
    }
  ]
}
```

### Agregar Más Cron Jobs
```json
{
  "crons": [
    {
      "path": "/api/cron/generate-plans",
      "schedule": "0 6 * * 1"
    },
    {
      "path": "/api/cron/cleanup-old-plans",
      "schedule": "0 2 * * 0"  // Domingo a las 2:00 AM
    }
  ]
}
```

## 📚 Referencias

- [Vercel Cron Jobs Documentation](https://vercel.com/docs/cron-jobs)
- [Cron Expression Generator](https://crontab.guru/)
- [Next.js API Routes](https://nextjs.org/docs/api-routes/introduction) 