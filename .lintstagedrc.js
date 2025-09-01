module.exports = {
  // Lint y formatear archivos TypeScript/JavaScript
  '*.{js,jsx,ts,tsx}': [
    'eslint --fix',
    'prettier --write'
  ],
  
  // Formatear archivos de configuración y datos
  '*.{json,md,yml,yaml}': [
    'prettier --write'
  ],
  
  // Formatear archivos CSS
  '*.{css,scss}': [
    'prettier --write'
  ],
  
  // Verificar tipos en archivos TypeScript
  '*.{ts,tsx}': [
    'tsc --noEmit'
  ]
} 