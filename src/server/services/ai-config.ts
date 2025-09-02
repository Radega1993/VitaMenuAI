/**
 * Configuración para el sistema de IA
 */

export const AI_CONFIG = {
  // Habilitar/deshabilitar la generación con IA real
  ENABLE_AI_GENERATION: false, // Cambiar a true cuando se resuelvan los problemas de conectividad
  
  // Configuración de DeepSeek
  DEEPSEEK: {
    API_URL: 'https://api.deepseek.com/v1/chat/completions',
    MODEL: 'deepseek-chat',
    TIMEOUT: 30000, // 30 segundos
    MAX_TOKENS: 8000
  },
  
  // Configuración de fallback
  FALLBACK: {
    USE_MOCK_RECIPES: true,
    LOG_FALLBACK_REASONS: true
  },
  
  // Configuración de logging
  LOGGING: {
    LOG_AI_ATTEMPTS: true,
    LOG_FALLBACKS: true,
    LOG_PERFORMANCE: true
  }
}

/**
 * Verifica si la IA está habilitada
 */
export function isAIEnabled(): boolean {
  return AI_CONFIG.ENABLE_AI_GENERATION && !!process.env.DEEPSEEK_API_KEY
}

/**
 * Obtiene la configuración de DeepSeek
 */
export function getDeepSeekConfig() {
  return AI_CONFIG.DEEPSEEK
}

/**
 * Obtiene la configuración de fallback
 */
export function getFallbackConfig() {
  return AI_CONFIG.FALLBACK
} 