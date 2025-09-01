.PHONY: help setup dev build test clean docker-up docker-down docker-logs db-migrate db-seed db-studio

# Variables
COMPOSE_FILE = docker-compose.yml
PROJECT_NAME = vitamenuai

help: ## Mostrar ayuda
	@echo "🚀 VitaMenuAI - Comandos disponibles:"
	@echo ""
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-15s\033[0m %s\n", $$1, $$2}'

setup: ## Configurar entorno de desarrollo completo
	@echo "🚀 Configurando entorno de desarrollo..."
	@./scripts/setup-dev.sh

dev: ## Ejecutar aplicación en modo desarrollo
	@echo "🔄 Iniciando aplicación en modo desarrollo..."
	@npm run dev

build: ## Construir aplicación para producción
	@echo "🔨 Construyendo aplicación..."
	@npm run build

test: ## Ejecutar tests
	@echo "🧪 Ejecutando tests..."
	@npm run test

clean: ## Limpiar entorno de desarrollo
	@echo "🧹 Limpiando entorno..."
	@./scripts/cleanup.sh

# Docker commands
docker-up: ## Levantar servicios Docker
	@echo "🐳 Levantando servicios Docker..."
	@docker compose -f $(COMPOSE_FILE) up -d

docker-down: ## Detener servicios Docker
	@echo "🛑 Deteniendo servicios Docker..."
	@docker compose -f $(COMPOSE_FILE) down

docker-logs: ## Ver logs de servicios Docker
	@echo "📋 Mostrando logs de servicios..."
	@docker compose -f $(COMPOSE_FILE) logs -f

docker-restart: ## Reiniciar servicios Docker
	@echo "🔄 Reiniciando servicios Docker..."
	@docker compose -f $(COMPOSE_FILE) restart

# Database commands
db-migrate: ## Ejecutar migraciones de base de datos
	@echo "🗄️ Ejecutando migraciones..."
	@npx prisma migrate dev

db-seed: ## Ejecutar seed de base de datos
	@echo "🌱 Ejecutando seed..."
	@npm run db:seed

db-studio: ## Abrir Prisma Studio
	@echo "🔍 Abriendo Prisma Studio..."
	@npm run db:studio

db-reset: ## Resetear base de datos
	@echo "🔄 Reseteando base de datos..."
	@npx prisma migrate reset

# Development utilities
install: ## Instalar dependencias
	@echo "📦 Instalando dependencias..."
	@npm install

lint: ## Ejecutar linting
	@echo "🔍 Ejecutando linting..."
	@npm run lint

format: ## Formatear código
	@echo "✨ Formateando código..."
	@npm run format

type-check: ## Verificar tipos TypeScript
	@echo "🔍 Verificando tipos..."
	@npm run type-check

# Quick start
start: docker-up install db-migrate db-seed dev ## Inicio rápido: levantar servicios, instalar dependencias y ejecutar
	@echo "✅ Entorno listo!"

# Production
prod: build ## Construir y ejecutar en producción
	@echo "🚀 Ejecutando en producción..."
	@npm start

# Monitoring
status: ## Ver estado de servicios
	@echo "📊 Estado de servicios:"
	@docker compose -f $(COMPOSE_FILE) ps

logs: ## Ver logs de todos los servicios
	@echo "📋 Logs de servicios:"
	@docker compose -f $(COMPOSE_FILE) logs --tail=50

# Helpers
shell: ## Abrir shell en contenedor de PostgreSQL
	@echo "🐚 Abriendo shell en PostgreSQL..."
	@docker compose -f $(COMPOSE_FILE) exec postgres /bin/bash

db-shell: ## Abrir shell en PostgreSQL
	@echo "🗄️ Abriendo shell en PostgreSQL..."
	@docker compose -f $(COMPOSE_FILE) exec postgres psql -U vitamenuai_user -d vitamenuai_dev 