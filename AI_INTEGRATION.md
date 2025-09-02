# 🤖 Integración con DeepSeek AI

## 📋 Descripción

VitaMenuAI ahora incluye integración completa con **DeepSeek AI** para generar recetas únicas, nutritivas y personalizadas. El sistema puede funcionar en dos modos:

- **🟢 Modo IA Real**: Genera recetas únicas usando DeepSeek
- **🟡 Modo Mock**: Genera recetas variadas predefinidas (fallback)

## 🚀 Configuración

### 1. Obtener API Key de DeepSeek

1. Ve a [DeepSeek Platform](https://platform.deepseek.com/)
2. Crea una cuenta o inicia sesión
3. Genera una nueva API key
4. Copia la API key

### 2. Configurar Variables de Entorno

Agrega tu API key en el archivo `.env.local`:

```env
# DeepSeek AI
DEEPSEEK_API_KEY="sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
```

### 3. Verificar Configuración

Ejecuta el script de prueba para verificar la integración:

```bash
node test-ai-integration.js
```

## 🔧 Funcionamiento

### Flujo de Generación

```mermaid
graph TD
    A[Usuario solicita plan] --> B[AgentOrchestrator]
    B --> C[RecipeAgent]
    C --> D{¿API Key configurada?}
    D -->|Sí| E[Generar con DeepSeek]
    D -->|No| F[Generar Mock]
    E --> G{¿Éxito?}
    G -->|Sí| H[Receta única generada]
    G -->|No| I[Fallback a Mock]
    F --> J[Receta variada predefinida]
    I --> J
    H --> K[Guardar en BD]
    J --> K
```

### Modo IA Real (DeepSeek)

Cuando `DEEPSEEK_API_KEY` está configurada:

- ✅ **Recetas únicas**: Cada receta es generada específicamente para el usuario
- ✅ **Personalización**: Respeta alergias, preferencias y restricciones
- ✅ **Ingredientes reales**: Lista de ingredientes específicos y cantidades
- ✅ **Pasos detallados**: Instrucciones paso a paso para cocinar
- ✅ **Nutrición precisa**: Valores nutricionales calculados por IA

### Modo Mock (Fallback)

Cuando no hay API key o falla la IA:

- 🟡 **Recetas variadas**: Diferentes recetas para cada día usando hash de fecha
- 🟡 **Ingredientes predefinidos**: Listas de ingredientes estándar
- 🟡 **Pasos genéricos**: Instrucciones básicas de cocina
- 🟡 **Nutrición estimada**: Valores nutricionales aproximados

## 📊 Comparación de Modos

| Característica | Modo IA Real | Modo Mock |
|----------------|---------------|-----------|
| **Unicidad** | ✅ Cada receta es única | 🟡 Variada por fecha |
| **Personalización** | ✅ Totalmente personalizada | 🟡 Parcialmente personalizada |
| **Ingredientes** | ✅ Específicos y reales | 🟡 Predefinidos |
| **Pasos** | ✅ Detallados y claros | 🟡 Genéricos |
| **Nutrición** | ✅ Preciso | 🟡 Estimado |
| **Velocidad** | 🟡 2-5 segundos | ✅ Instantáneo |
| **Costo** | 🟡 $0.001-0.005 por receta | ✅ Gratis |

## 🧪 Pruebas

### Script de Prueba

```bash
# Probar integración completa
node test-ai-integration.js

# Probar solo el agente de recetas
node -e "
import('./src/server/services/agents/RecipeAgent.js').then(m => {
  const agent = m.RecipeAgent.getInstance()
  console.log('✅ RecipeAgent cargado correctamente')
})
"
```

### Verificar en Dashboard

1. Accede al dashboard: `http://localhost:3000/dashboard`
2. Verifica que las recetas sean diferentes cada día
3. Revisa los logs del servidor para ver el modo de generación

## 🐛 Troubleshooting

### Error: "API key de DeepSeek no configurada"

**Solución:**
```bash
# Verificar que .env.local existe
ls -la .env.local

# Verificar que DEEPSEEK_API_KEY está configurada
grep DEEPSEEK_API_KEY .env.local
```

### Error: "Error en API de DeepSeek: 401"

**Solución:**
- Verifica que la API key sea válida
- Regenera la API key en DeepSeek Platform
- Asegúrate de que tenga créditos disponibles

### Error: "No se encontró JSON válido en la respuesta"

**Solución:**
- La IA puede estar devolviendo texto en lugar de JSON
- El sistema automáticamente hace fallback a modo mock
- Revisa los logs para más detalles

### Recetas repetitivas

**Solución:**
- Verifica que `DEEPSEEK_API_KEY` esté configurada
- Revisa los logs para confirmar que se está usando IA real
- Limpia la caché del navegador

## 📈 Monitoreo

### Logs del Servidor

```bash
# Ver logs en tiempo real
npm run dev

# Buscar logs de IA
grep "Agente Recetas" logs/app.log
```

### Indicadores de Modo

- **🟢 IA Real**: `"Receta generada exitosamente con IA"`
- **🟡 Mock**: `"No hay API key, usando receta mock"`
- **⚠️ Fallback**: `"Fallback a receta mock por error de IA"`

## 🔮 Próximos Pasos

### Mejoras Planificadas

1. **Cache de recetas**: Evitar regenerar recetas similares
2. **A/B Testing**: Comparar recetas de IA vs mock
3. **Feedback del usuario**: Permitir calificar recetas generadas
4. **Optimización de prompts**: Mejorar calidad de recetas generadas
5. **Múltiples modelos**: Soporte para OpenAI, Claude, etc.

### Integración con Frontend

- Mostrar indicador de modo de generación
- Permitir regenerar recetas individuales
- Mostrar progreso de generación en tiempo real
- Historial de recetas generadas

## 📚 Recursos

- [DeepSeek Platform](https://platform.deepseek.com/)
- [DeepSeek API Documentation](https://platform.deepseek.com/docs)
- [VitaMenuAI GitHub](https://github.com/tu-usuario/vitamenuai)
- [Documentación del Proyecto](./README.md)

---

**¿Necesitas ayuda?** Abre un issue en GitHub o contacta al equipo de desarrollo. 