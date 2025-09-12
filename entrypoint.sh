#!/bin/sh
set -e

echo "🌍 Entorno detectado: $ENVIRONMENT"

if [ "$ENVIRONMENT" = "development" ]; then
  echo "🚀 Modo DESARROLLO"
  npm install
  npx prisma generate 
  npx prisma migrate deploy
  npm run dev
else
  echo "🚀 Modo PRODUCCIÓN"
  npm install --only=production
  npx prisma generate
  npx prisma migrate deploy
  npm run build
  npm run start
fi
