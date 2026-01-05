# API Backend para E-Commerce — NestJS

Proyecto backend desarrollado con **NestJS**, **TypeORM** y **PostgreSQL**, que ofrece una **API REST completa para un sistema de e-commerce**.  
Incluye autenticación con JWT, control de roles, gestión de productos, usuarios, pedidos, categorías y carga de imágenes con **Cloudinary**.

---

## Funcionalidades Principales

- **Autenticación y Roles**
  - Registro e inicio de sesión mediante tokens JWT
  - Roles diferenciados (Administrador / Usuario)
- **Usuarios**
  - CRUD de usuarios  
  - Acceso restringido a los administradores
- **Productos**
  - Creación, edición, eliminación y listado de productos
  - Subida de imágenes a Cloudinary
  - Asociación con categorías
- **Categorías**
  - Creación y mantenimiento de categorías
- **Pedidos**
  - Registro de pedidos vinculados a usuarios y productos
  - Control automático de stock
- **Documentación**
  - Swagger habilitado en `/api/docs` para probar los endpoints

---

## Tecnologías Utilizadas

| Herramienta | Descripción |
|--------------|-------------|
| **NestJS** | Framework Node.js para construir aplicaciones escalables |
| **TypeORM** | ORM para manejar la base de datos relacional |
| **PostgreSQL** | Sistema de base de datos |
| **Cloudinary** | Servicio para almacenar y gestionar imágenes |
| **JWT** | Mecanismo de autenticación |
| **Class-Validator / Class-Transformer** | Validación y transformación de datos |
| **Swagger (OpenAPI)** | Documentación interactiva de la API |

---

## ⚙️ Configuración del Entorno

1. Clona el repositorio:
   ```bash
   git clone <tu-repo-url>

2. Entra al directorio del proyecto:

cd <nombre-del-proyecto>

3. Instala las dependencias:

npm install

4. Crea un archivo .env en la raíz del proyecto siguiendo el ejemplo de .env.example:

DB_NAME=
DB_HOST=
DB_PORT=
DB_USERNAME=
DB_PASSWORD=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
JWT_SECRET=

5. Ejecución
# Entorno de desarrollo
npm run start:dev

# Entorno de producción
npm run start:prod

Por defecto, la API se ejecuta en:
http://localhost:3000

La documentación de Swagger estará disponible en:
http://localhost:3000/api/docs
