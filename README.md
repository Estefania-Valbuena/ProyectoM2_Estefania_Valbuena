# MiniBlog API 📱

API RESTful para gestionar **autores (`authors`)** y **publicaciones (`posts`)** de un blog, donde un autor puede tener múltiples publicaciones asociadas. Construida con **Node.js**, **Express** y **PostgreSQL**, documentada con **OpenAPI 3.0 (Swagger UI)** y desplegada en **Railway**.

* **API en producción:** https://proyectom2estefaniavalbuena-production.up.railway.app
* **Documentación interactiva (Swagger UI):** https://proyectom2estefaniavalbuena-production.up.railway.app/api-docs/
* **Healthcheck:** https://proyectom2estefaniavalbuena-production.up.railway.app/health

---

## Tecnologías 🌐

* **Runtime y Framework:** Node.js + Express
* **Base de datos:** PostgreSQL (`pg` con consultas SQL parametrizadas)
* **Documentación:** OpenAPI 3.0.3 + `yamljs` + `swagger-ui-express`
* **Testing:** Jest + Supertest (pruebas de integración contra PostgreSQL)
* **Despliegue:** Railway (servicio web + PostgreSQL gestionado)

---

## Requisitos previos ✅

* **Node.js** (probado con `v26.13.0`)
* **PostgreSQL** y cliente CLI `psql`
* **Git**

---

## Ejecución en local 📍

### 1. Clonar el repositorio e instalar dependencias

```bash
git clone [https://github.com/Estefania-Valbuena/ProyectoM2_Estefania-Valbuena.git](https://github.com/Estefania-Valbuena/ProyectoM2_Estefania-Valbuena.git)
cd ProyectoM2_Estefania-Valbuena
npm install
```

### 2. Crear la base de datos y ejecutar los scripts SQL

```bash
psql -U postgres -c "CREATE DATABASE miniblog_db;"
psql -U postgres -d miniblog_db -f sql/setup.sql
psql -U postgres -d miniblog_db -f sql/seed.sql
```

* `sql/setup.sql` crea las tablas `authors` y `posts` con sus llaves primarias, foráneas y restricciones.
* `sql/seed.sql` inserta registros iniciales de prueba.

### 3. Configurar las variables de entorno

Copia `.env.example` a `.env` y completa tus credenciales locales:

```env
PORT=3000
DATABASE_URL=postgresql://postgres:TU_CONTRASEÑA@localhost:5432/miniblog_db
```

> El archivo `.env` está incluido en `.gitignore` y no se sube al repositorio.

### 4. Iniciar el servidor

```bash
npm run dev    # modo desarrollo con reinicio automático (nodemon)
npm start      # modo producción / ejecución normal
```

La API quedará disponible en `http://localhost:3000`. Puedes verificar su estado con `GET /health`.

---

## Scripts disponibles

| Comando | Descripción |
| :--- | :--- |
| `npm start` | Inicia el servidor en modo normal (`node src/server.js`) |
| `npm run dev` | Inicia el servidor con `nodemon` y reinicia automáticamente ante cambios |
| `npm test` | Ejecuta la suite de pruebas de integración con Jest y Supertest |

---

## Endpoints de la API

| Método | Ruta | Descripción | Códigos HTTP |
| :--- | :--- | :--- | :--- |
| `GET` | `/health` | Verifica el estado del servicio (`{ "status": "ok", "service": "miniblog-api" }`) | `200` |
| `GET` | `/authors` | Lista todos los autores registrados | `200` |
| `GET` | `/authors/:id` | Obtiene el detalle de un autor por su ID | `200`, `400`, `404` |
| `POST` | `/authors` | Crea un nuevo autor (`email` único) | `201`, `400` |
| `PUT` | `/authors/:id` | Actualiza los datos de un autor existente | `200`, `400`, `404` |
| `DELETE` | `/authors/:id` | Elimina un autor y sus publicaciones asociadas | `200`, `400`, `404` |
| `GET` | `/posts` | Lista todas las publicaciones | `200` |
| `GET` | `/posts/:id` | Obtiene el detalle de una publicación por su ID | `200`, `400`, `404` |
| `GET` | `/posts/author/:authorId` | Obtiene un autor junto con todas sus publicaciones | `200`, `400`, `404` |
| `POST` | `/posts` | Crea una nueva publicación vinculada a un `author_id` válido | `201`, `400` |
| `PUT` | `/posts/:id` | Actualiza una publicación existente | `200`, `400`, `404` |
| `DELETE` | `/posts/:id` | Elimina una publicación | `200`, `400`, `404` |

### Reglas de validación y manejo de errores

* **`authors`:** `name` y `email` son obligatorios y no pueden estar vacíos; `email` debe ser único.
* **`posts`:** `title`, `content` y `author_id` son obligatorios; `author_id` debe corresponder a un autor existente.
* **Errores:** Los IDs inválidos o datos incompletos retornan `400`; recursos inexistentes retornan `404`; cualquier fallo inesperado es capturado por el middleware global y responde `500`.

---

## Tests 🧪

```bash
npm test
```

* Incluye pruebas de integración con **Jest** y **Supertest** sobre los endpoints reales de `authors` y `posts`, validando flujos exitosos (`200`, `201`) y manejo de errores (`400`, `404`).
* Los tests se conectan a la base de datos configurada en `.env`, por lo que PostgreSQL debe estar activo antes de ejecutarlos.

---

## Documentación OpenAPI 🗂️

La especificación completa de la API está definida en `docs/openapi.yaml` y se carga en `src/app.js` mediante `fs.readFileSync`, `path.join` y `yamljs` para servirse con `swagger-ui-express`:

1. Inicia el servidor con `npm run dev` (o accede al entorno desplegado).
2. Abre `http://localhost:3000/api-docs/` en local o https://proyectom2estefaniavalbuena-production.up.railway.app/api-docs/ en producción.
3. Usa **Try it out** para probar cada endpoint directamente desde el navegador.

---

## Despliegue en Railway 📊

1. **Base de datos:** En un proyecto de Railway, agrega un servicio **PostgreSQL**.
2. **Creación de tablas y datos iniciales:** Usando la `DATABASE_PUBLIC_URL` del servicio PostgreSQL, ejecuta desde tu terminal local:

```bash
psql "<DATABASE_PUBLIC_URL>" -f sql/setup.sql
psql "<DATABASE_PUBLIC_URL>" -f sql/seed.sql
```

3. **Servicio de la aplicación:** Selecciona **+ Add → GitHub Repository** y vincula `ProyectoM2_Estefania-Valbuena`. Railway instala dependencias con `npm install` y arranca la aplicación con `npm start`.
4. **Variables de entorno (en el servicio de la API):**

| Variable | Valor |
| :--- | :--- |
| `NODE_ENV` | `production` |
| `DATABASE_URL` | `${{Postgres.DATABASE_URL}}` |

> El nombre del servicio referenciado (`Postgres`) debe coincidir exactamente con el nombre del servicio de base de datos en Railway. La variable `PORT` es inyectada automáticamente por Railway.

5. **Dominio público:** En **Settings → Networking → Generate Domain** se genera la URL pública (`https://proyectom2estefaniavalbuena-production.up.railway.app`). Cada `git push` a `main` redespliega la aplicación automáticamente.

---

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
├── .gitignore
├── package.json
└── README.md
```

**Arquitectura por capas:** `routes` (enrutamiento y códigos HTTP) → `services` (lógica de negocio y consultas SQL parametrizadas con `pg`) → `PostgreSQL`. Los errores se delegan de forma centralizada a `middlewares/errorHandler.js`.

---

## Registro del uso de IA 🤖

**Herramienta:** Gemini, utilizada como apoyo de estudio, revisión de arquitectura y depuración paso a paso durante el desarrollo y despliegue del proyecto.

### Prompts y cómo influyeron en el proyecto ⚙️

| # | Tema / consulta | Qué aportó la IA | Cómo influyó en el proyecto |
| :--- | :--- | :--- | :--- |
| 1 | Integración de OpenAPI y Swagger UI en `src/app.js` junto con `/health` | Uso de `path.join`, `fs.readFileSync`, `yamljs` y `swagger-ui-express` para leer `docs/openapi.yaml` y exponer `/api-docs/`. | Se configuró la documentación interactiva de la API y el endpoint de verificación de estado. |
| 2 | Diagnóstico de `Failed to load API definition` y error al cargar `docs/openapi.yaml` | Se identificó que `yaml.parse()` recibe el contenido leído del archivo (no la ruta) y se añadió validación sobre el objeto parseado. | Se evitó que Swagger solicitara rutas inexistentes y se corrigió el arranque del servidor. |
| 3 | Orden de carga de variables de entorno en `src/server.js` y despliegue en Railway | Se ubicó `require('dotenv').config()` en la primera línea de `src/server.js` y se estructuró el enlace entre GitHub, PostgreSQL y variables en Railway. | Se estabilizó la lectura de `DATABASE_URL` y `PORT` tanto en desarrollo local como en producción. |
| 4 | Revisión y mejora de documentación (`README.md`) | Estructuración de secciones técnicas, comandos de instalación, tabla de endpoints y guía de despliegue. | Se consolidó una documentación clara y reproducible para evaluar y ejecutar el proyecto. |

### Cómo validé y adapté las sugerencias

* Probé cada cambio en local (`npm run dev`, `GET /health`, `GET /api-docs/` y `npm test`) antes de hacer commit.
* Verifiqué que los archivos modificados estuvieran guardados antes de ejecutar pruebas o subir cambios a GitHub.
* Comprobé que `.env` permaneciera fuera del control de versiones y que `.env.example` contuviera únicamente valores de ejemplo.
* Adapté todas las rutas, scripts y nombres de archivos a la estructura real de mi repositorio (`sql/`, `src/`, `docs/`, `tests/`).

---

## Autora ✍️

**Estefanía Valbuena**  
[GitHub](https://github.com/Estefania-Valbuena)
