
# Signal Watcher Backend

## Descripción

Signal Watcher es una solución backend diseñada para gestionar y monitorizar señales de datos en tiempo real. Este backend está construido utilizando Node.js y TypeScript, y está configurado para integrarse fácilmente con contenedores Docker para su despliegue.

## Estructura del Proyecto

Este proyecto sigue la siguiente estructura:

```
├── docker-compose.yml     # Configuración de Docker para orquestación de contenedores
├── Dockerfile             # Imagen base de Docker para el backend
├── entrypoint.sh          # Script de inicio para el contenedor Docker
├── jest.config.ts         # Configuración para las pruebas con Jest
├── package.json           # Gestión de dependencias del proyecto
├── package-lock.json      # Registro de dependencias exactas
├── tsconfig.json          # Configuración de TypeScript
├── .env                   # Variables de entorno del proyecto
├── .env.example           # Ejemplo de configuración de variables de entorno
├── .gitignore             # Archivos y directorios a ignorar por Git
├── src                    # Código fuente del backend
├── prisma                 # Archivos relacionados con Prisma ORM
└── .github                # Configuración para GitHub Actions (CI/CD)
```

## Instalación

### Requisitos previos
- Docker y Docker Compose instalados.
- Node.js y npm (solo si quieres correr el backend de manera local sin Docker).

### Pasos para la instalación

1. Clona este repositorio:

   ```bash
   git clone https://github.com/tu_usuario/signal-watcher-backend.git
   ```

2. Navega al directorio del proyecto:

   ```bash
   cd signal-watcher-backend
   ```

3. Configura las variables de entorno, renombrando `.env.example` a `.env`:

   ```bash
   cp .env.example .env
   ```

   Luego, abre el archivo `.env` y configura los valores según tu entorno.

4. Para ejecutar el backend con Docker Compose:

   ```bash
   docker-compose up --build
   ```

5. Si prefieres ejecutarlo localmente sin Docker, primero instala las dependencias:

   ```bash
   npm install
   ```

6. Ejecuta el proyecto localmente:

   ```bash
   npm run start
   ```

## Pruebas

Este proyecto está configurado para usar Jest como framework de pruebas. Para correr las pruebas, ejecuta:

```bash
npm run test
```

## CI/CD

El flujo de CI/CD está configurado usando GitHub Actions. El archivo `.github` contiene la configuración para los flujos de trabajo automatizados, incluyendo pruebas y despliegue.

## Contribución

1. Haz un fork del repositorio.
2. Crea una nueva rama (`git checkout -b feature-nueva-funcionalidad`).
3. Realiza tus cambios y haz commit (`git commit -am 'Añadir nueva funcionalidad'`).
4. Envía un pull request.

## Licencia

Este proyecto está bajo la licencia MIT. Consulta el archivo `LICENSE` para más detalles.