-- Script de inicialización para PostgreSQL
-- Este archivo se ejecuta automáticamente al crear el contenedor

-- Crear extensiones útiles
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Crear índices para mejorar el rendimiento
-- (Se crearán automáticamente con Prisma, pero podemos optimizar algunos)

-- Comentario: Los modelos y tablas se crearán automáticamente con Prisma
-- Este archivo puede usarse para configuraciones específicas de PostgreSQL 