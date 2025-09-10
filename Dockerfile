FROM node:20
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build || true
EXPOSE 3001
CMD ["npx", "ts-node-dev", "src/index.ts"]
