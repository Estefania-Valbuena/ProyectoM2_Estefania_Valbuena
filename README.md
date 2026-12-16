# MiniBlog API📱

API REST para gestionar `authors` y `posts` de un blog. Un `author` puede tener muchos `posts`. Construida con Node.js, Express y PostgreSQL, documentada con OpenAPI (Swagger UI) y desplegada en Railway.

API en producción: https://[TU_URL_DE_RAILWAY].up.railway.app
Documentación (Swagger UI): https://[TU_URL_DE_RAILWAY].up.railway.app/api-docs/

## Tecnologías 🌐

- Node.js + Express
- PostgreSQL (`pg`, consultas SQL parametrizadas)
- Jest + Supertest (tests)
- OpenAPI 3.0.3 + `js-yaml` + `swagger-ui-express`
- Railway (deploy)

## Requisitos ✅

- Node.js (probado con v26.13.0)
- PostgreSQL y `psql`
- Git

## Ejecutar en local📍

1. Clonar e instalar dependencias

```bash
git clone [https://github.com/Estefania-Valbuena/ProyectoM2_Estefania-Valbuena.git](https://github.com/Estefania-Valbuena/ProyectoM2_Estefania-Valbuena.git)
cd ProyectoM2_Estefania-Valbuena
npm install
```

2. Crear la base de datos y ejecutar los scripts SQL

```bash
psql -U postgres -c "CREATE DATABASE miniblog_db;"
psql -U postgres -d miniblog_db -f sql/setup.sql
psql -U postgres -d miniblog_db -f sql/seed.sql
```

`setup.sql` crea las tablas `authors` y `posts`; `seed.sql` carga datos de ejemplo.

3. Configurar las variables de entorno

Copia `.env.example` a `.env` y completa tus datos:

```env
PORT=3000
DATABASE_URL=postgresql://postgres:TU_CONTRASEÑA@localhost:5432/miniblog_db
```

El archivo `.env` no se sube a Git.

4. Iniciar el servidor

```bash
npm run dev    # con reinicio automático (nodemon)
npm start      # modo normal
```

La API queda en `http://localhost:3000`. Prueba con `GET /health`.

## Scripts

| Comando | Qué hace |
| :--- | :--- |
| `npm start` | Inicia el servidor |
| `npm run dev` | Inicia el servidor y lo reinicia al guardar cambios |
| `npm test` | Ejecuta los tests |

## Endpoints

| Método | Ruta | Descripción | Códigos |
| :--- | :--- | :--- | :--- |
| `GET` | `/health` | Estado de la API (`{ status: 'ok', service: 'miniblog-api' }`) | 200 |
| `GET` | `/authors` | Listar `authors` | 200 |
| `GET` | `/authors/:id` | Detalle de un `author` | 200, 400, 404 |
| `POST` | `/authors` | Crear `author` (email único) | 201, 400 |
| `PUT` | `/authors/:id` | Actualizar `author` | 200, 400, 404 |
| `DELETE` | `/authors/:id` | Eliminar `author` y sus `posts` | 204, 400, 404 |
| `GET` | `/posts` | Listar `posts` | 200 |
| `GET` | `/posts/:id` | Detalle de un `post` | 200, 400, 404 |
| `GET` | `/posts/author/:authorId` | `Author` con sus `posts` | 200, 400, 404 |
| `POST` | `/posts` | Crear `post` | 201, 400 |
| `PUT` | `/posts/:id` | Actualizar `post` | 200, 400, 404 |
| `DELETE` | `/posts/:id` | Eliminar `post` | 204, 400, 404 |

Cualquier error inesperado responde `500`.

Validaciones: `name` y `email` no vacíos en `authors` (email único); `title`, `content` y `author_id` no vacíos en `posts` (el `author` debe existir).

## Tests

```bash
npm test
```

Pruebas de integración con Jest y Supertest cubriendo el flujo de `authors` y `posts` y casos de error (`400` y `404`).

Los tests usan la base de datos configurada en `.env`, así que PostgreSQL debe estar corriendo.

## Documentación OpenAPI 🗂️

La especificación está en `docs/openapi.yaml` y se carga en `src/app.js` mediante `fs.readFileSync`, `path.join` y `js-yaml` para servirse con Swagger UI:

1. Ejecuta `npm run dev`.
2. Abre `http://localhost:3000/api-docs/`.
3. Usa **Try it out** para probar cada endpoint.

En producción: `https://[TU_URL_DE_RAILWAY].up.railway.app/api-docs/`

## Deploy en Railway 📊

1. **Base de datos:** en un proyecto nuevo de Railway, agrega un servicio **PostgreSQL**.

2. **Cargar las tablas:** con la `DATABASE_PUBLIC_URL` del servicio PostgreSQL, ejecuta desde tu computadora:

```bash
psql "<DATABASE_PUBLIC_URL>" -f sql/setup.sql
psql "<DATABASE_PUBLIC_URL>" -f sql/seed.sql
```

3. **Aplicación:** **New → GitHub Repo** y selecciona este repositorio. Railway ejecuta `npm install` y `npm start`.

4. **Variables de entorno (servicio de la app):**

| Variable | Valor |
| :--- | :--- |
| `NODE_ENV` | `production` |
| `DATABASE_URL` | `${{Postgres.DATABASE_URL}}` |

El nombre del servicio en la referencia debe coincidir exactamente (distingue mayúsculas) con el del servicio PostgreSQL. `PORT` lo asigna Railway automáticamente.

5. **Dominio público:** **Settings → Networking → Generate Domain**.

### URLs

- **URL pública de la API:** `https://[TU_URL_DE_RAILWAY].up.railway.app`
- **URL interna de la base de datos** (solo accesible dentro de Railway): `postgresql://postgres:<PASSWORD>@postgres.railway.internal:5432/railway`

Cada `git push` a `main` redespliega automáticamente.

## Estructura del proyecto

```text
├── docs/
│   └── openapi.yaml
├── sql/
│   ├── setup.sql
│   └── seed.sql
├── src/
│   ├── config/
│   ├── middlewares/
│   │   └── errorHandler.js
│   ├── routes/
│   │   ├── authorsRoutes.js
│   │   └── postsRoutes.js
│   ├── services/
│   │   ├── authorsService.js
│   │   └── postsService.js
│   ├── app.js
│   └── server.js
├── tests/
│   └── api.test.js
├── .env.example
└── package.json
```

Flujo de una request: `routes` → `services` (consultas SQL parametrizadas con `pg`) → PostgreSQL. Los errores llegan al middleware `errorHandler`.

## Registro del uso de IA

Herramienta: **Gemini**, usada como apoyo de estudio y depuración paso a paso. Avancé probando cada etapa en local antes de continuar.

### Prompts y cómo influyeron en el proyecto ⚙️

| # | Tema / consulta | Qué aportó la IA | Cómo influyó en el proyecto |
| :--- | :--- | :--- | :--- |
| 1 | Integración de OpenAPI y Swagger UI en `src/app.js` junto con `/health` | Uso de `path.join`, `fs.readFileSync`, `js-yaml` y `swagger-ui-express` para leer `docs/openapi.yaml` y exponer `/api-docs`. | Se configuró la documentación interactiva de la API y el endpoint de verificación de estado. |
| 2 | Diagnóstico de `Failed to load API definition` y `Error: No se pudo cargar un documento OpenAPI válido desde docs/openapi.yaml` | Se identificó que `yaml.load()` recibe el contenido del archivo (no la ruta), se añadió validación sobre el documento parseado y se revisó el guardado y formato de `docs/openapi.yaml`. | Se evitó que Swagger intentara pedir una ruta inexistente y se corrigió el arranque de la aplicación. |
| 3 | Revisión de estado del servidor en terminal y actualización del `README.md` | Lectura de salidas de `nodemon`, comprobación de archivos modificados/sin guardar y redacción de la documentación del repositorio. | Se estabilizó la revisión local y se actualizó el `README.md` manteniendo la estructura del proyecto. |

### Cómo validé y adapté lo que sugirió la IA 🤖

- Probé cada cambio en local (`npm run dev`, `GET /health`, `GET /api-docs/` y `npm test`) antes de continuar.
- Guardé los archivos modificados (`src/app.js` y `docs/openapi.yaml`) y revisé que no quedaran cambios sin guardar ni paneles duplicados.
- Revisé que `.env` no se subiera a Git y que `.env.example` solo tuviera valores de ejemplo.
- Adapté las rutas, comandos y nombres de carpetas a la estructura real de mi repositorio (`sql/`, `src/`, `docs/`, `tests/`).
- Hice commits pequeños y descriptivos.

## Autora ✍️

Estefanía Valbuena
