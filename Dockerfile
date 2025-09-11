FROM node:18-alpine

WORKDIR /app

# Copiamos primero package.json para cache de dependencias
COPY package*.json ./

# Instalamos dependencias
RUN npm install

# Copiamos todo el código
COPY . .

# Damos permisos al entrypoint
RUN chmod +x entrypoint.sh

EXPOSE 3001

ENTRYPOINT ["./entrypoint.sh"]



