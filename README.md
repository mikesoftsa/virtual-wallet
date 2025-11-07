# Billetera Virtual

Sistema de billetera virtual desarrollado con NestJS y React, que permite registrar clientes, recargar billeteras y realizar pagos seguros con confirmación por token.

## Descripción

Este proyecto es una aplicación de billetera virtual que consta de tres servicios principales:

- **Database Service**: Servicio backend que maneja la lógica de negocio, persistencia de datos y envío de emails.
- **Client Service**: Servicio intermedio que actúa como API Gateway, comunicándose con el Database Service.
- **Web Client**: Interfaz de usuario desarrollada con React y Vite.

## Requisitos Previos

- **Node.js** (v18 o superior)
- **Docker** y **Docker Compose** (opcional, para ejecutar todo con Docker)
- **npm**

## Instalación y Ejecución

Esta es la forma más sencilla de levantar todo el proyecto:

1. **Clonar el repositorio** (si aún no lo has hecho):

```bash
git clone <repository-url>
cd virtual-wallet
cd database-service && npm install
cd ../client-service && npm install
cd ../web-client && npm install
```

2. **Levantar todos los servicios**:

```bash
docker-compose up -d --build
```

Esto levantará:

- MySQL en el puerto 3306
- Database Service en el puerto 3001
- Client Service en el puerto 3002
- Web Client en el puerto 3000

3. **Acceder a la aplicación**:
   - Frontend: http://localhost:3000
   - Client Service API: http://localhost:3002/api/client
   - Database Service API: http://localhost:3001/api/db

## Colecciones de Postman

El proyecto incluye colecciones de Postman completamente documentadas para facilitar las pruebas de los endpoints de la API.

### Importar Colecciones

Para importar las colecciones en Postman:

#### Opción 1: Desde la aplicación de Postman (Recomendado)

1. **Abrir Postman** en tu computadora

2. **Hacer clic en "Import"** (botón ubicado en la esquina superior izquierda)

3. **Seleccionar "File"** en las opciones de importación

4. **Navegar a la carpeta `postman/`** del proyecto y seleccionar las colecciones:

   - `Customers.postman_collection.json`
   - `Payments.postman_collection.json`
   - `Wallets.postman_collection.json`

5. **Hacer clic en "Import"** para agregar las colecciones

6. Las colecciones aparecerán en el panel izquierdo de Postman con toda su documentación

#### Opción 2: Arrastrar y soltar

1. **Abrir Postman**

2. **Arrastrar los archivos JSON** desde la carpeta `postman/` directamente a la ventana de Postman

3. Postman detectará automáticamente los archivos y los importará

### Colecciones Disponibles

- **Customers**: Endpoints para la gestión de clientes

  - `POST /customers` - Crear cliente

- **Payments**: Endpoints para la gestión de pagos

  - `POST /payments/create` - Crear sesión de pago
  - `POST /payments/confirm` - Confirmar pago con token

- **Wallets**: Endpoints para la gestión de billeteras
  - `POST /wallets/charge` - Recargar billetera
  - `GET /wallets/balance` - Consultar saldo

### Ver Documentación

Cada colección incluye documentación completa que puedes ver:

1. **Hacer clic derecho en una colección** → Seleccionar "View Documentation"
2. O hacer clic en el icono de documentación (📖) junto al nombre de la colección

La documentación incluye:

- Descripción de cada endpoint
- Parámetros requeridos y opcionales
- Ejemplos de request y response
- Códigos de error posibles
- Validaciones y reglas de negocio

### Notas Importantes

- Las colecciones están configuradas para usar `http://localhost:3002/api/client` como base URL
- Asegúrate de que los servicios estén ejecutándose antes de probar los endpoints
- Los ejemplos incluyen datos de prueba que puedes modificar según tus necesidades
