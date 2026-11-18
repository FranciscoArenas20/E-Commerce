# Orbita

Frontend adaptable de catálogo, hecho con HTML, CSS y JavaScript sin dependencias de compilación. Requiere Node.js 20 o superior para el servidor local.

```sh
cd front
npm run dev
```

Abre http://localhost:5173. `npm run build` genera `dist/` para cualquier alojamiento estático. `npm run check` comprueba la sintaxis JavaScript.

Incluye búsqueda, categorías, ordenación, detalle de producto, disponibilidad y bolsa persistente. El pago y la creación de pedidos no están implementados; la interfaz lo indica. Los productos de demostración se muestran únicamente cuando no hay API configurada.

Para usar el backend, establece `apiUrl` en `config.js`, por ejemplo `http://localhost:3001`. Debe apuntar al origen del backend NestJS, nunca a PostgreSQL. La API debe permitir el origen del frontend mediante `FRONTEND_ORIGINS`. Se consultan páginas de `/products`; los importes se muestran en USD.

La marca y textos están en `index.html`, los colores y estilos en `styles.css`. Las fotografías de demostración se cargan desde Unsplash y las fuentes desde Google Fonts; requieren acceso a Internet. Sustituye fotos, productos y categorías de presentación al adaptar la tienda a una marca concreta.

## PostgreSQL en Railway

El proyecto Railway debe contener únicamente PostgreSQL. Copia su `DATABASE_PUBLIC_URL` a `DATABASE_URL` en el archivo local ignorado `back/ecommerce-francisco-arenas20/.env.development` para conectar el backend desde tu equipo. No publiques esta URL ni la uses en `config.js`.

En una base nueva vacía, establece `DB_SYNCHRONIZE=true` para crear las tablas inicialmente. Después desactívalo y usa migraciones para cambios de esquema. La compatibilidad SSL se controla con `DB_SSL=true` solo si el servidor acepta TLS. Configura además `JWT_SECRET` y Cloudinary según el backend. El despliegue de la base no despliega la API ni el frontend.

## Panel y API local

La base Railway ya tiene el esquema inicial. Inicia el backend desde su directorio con `npm run build` y `npm run start:prod`; usa el puerto 3001 en el entorno local. El frontend consulta esa API en `config.js`. Swagger est? en http://localhost:3001/api.

Entra en **Mi cuenta** para registrarte. Las nuevas cuentas son clientes. Para habilitar tu cuenta como administradora, ejecuta desde el backend:

`node scripts/make-admin.cjs tu-correo@example.com`

Vuelve a iniciar sesi?n. El administrador puede crear, editar y eliminar productos; subir im?genes JPG/PNG/WebP de hasta 200 KB; gestionar usuarios; consultar pedidos; cargar categor?as y productos iniciales. La carga de im?genes requiere las credenciales Cloudinary en el backend. La carga inicial de productos pide confirmaci?n porque puede actualizar precios y stock existentes.

Los clientes solo consultan o modifican su cuenta y sus pedidos. El servidor comprueba permisos, calcula totales y descuenta stock dentro de una transacci?n. Los pedidos guardan cantidades y precios del momento de compra. Las cuentas/productos vinculados a pedidos no se eliminan; los productos se pueden retirar poniendo el stock en cero. No se editan roles desde el navegador.

Las categor?as solo tienen consulta y carga inicial: el backend no ofrece CRUD de categor?as, edici?n/cancelaci?n de pedidos, pagos ni recuperaci?n de contrase?as.

La sesi?n se guarda por pesta?a y expira seg?n el JWT. Para bases nuevas vac?as: compila y ejecuta `node scripts/init-db.cjs`; el comando rechaza bases que ya tienen tablas. No actives sincronizaci?n autom?tica sobre datos existentes. `SEED_ON_START` est? desactivado por defecto para evitar sobrescribir el cat?logo al reiniciar.

### Verificaci?n

`npm run check` y `npm run build` en el frontend; `npm run build` en el backend. Con la API en 3001, `node scripts/test-panel.cjs` desde el backend comprueba flujos y permisos con registros temporales que elimina al terminar. La subida a Cloudinary necesita una prueba con credenciales v?lidas.
