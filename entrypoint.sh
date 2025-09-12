#!/bin/sh
set -e

echo "🌍 Entorno detectado: $ENVIRONMENT"

if [ "$ENVIRONMENT" = "development" ]; then
  echo "🚀 Modo DESARROLLO"
  # Instalar todas las dependencias, incluyendo devDependencies
  npm install
  npx prisma generate
  npx prisma migrate deploy
  npm run dev
else
  echo "🚀 Modo PRODUCCIÓN"
  # Instalar todas las dependencias de producción y desarrollo
  npm install --dev
  npx prisma generate
  npx prisma migrate deploy
  npm run build
  npm run start
fi