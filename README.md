# Garash — guía técnica y funcional

Documento interno de referencia del estado actual del repositorio. Describe lo que está implementado en el código y distingue esas capacidades de las reglas e interfaces que solo aparecen en documentación o prototipos.

## 1. Visión general y alcance funcional

Garash se plantea como una plataforma de descubrimiento musical hiperlocal y feedback estructurado: artistas cargan maquetas y oyentes pueden evaluarlas. El modelo contempla perfiles con roles `artist` y `listener`, tracks asociados a artistas y reseñas asociadas a tracks y personas.

El problema al que apunta es dar visibilidad local a artistas emergentes y facilitar que reciban devoluciones útiles de oyentes de su entorno, en vez de depender solo de métricas de popularidad. Esa es la intención del producto; hoy el código ofrece principalmente gestión de tracks y reseñas, no un algoritmo de descubrimiento.

El producto todavía no implementa el flujo completo de descubrimiento descrito en el diseño. La interfaz React disponible hoy es una aplicación sencilla de gestión de tracks y reseñas; no ofrece login, alta de perfiles, reproducción de audio, feed de descubrimiento ni recomendaciones.

### Usuarios y roles

- La base de datos define los roles `artist` y `listener` en `Profile.roles`; una cuenta puede tener ambos.
- El backend raíz verifica Bearer tokens de Supabase. La interfaz todavía no tiene login ni envía esos tokens; por eso la autenticación backend aún no está conectada al frontend.
- No existen rutas CRUD de perfiles ni una validación de autorización por rol.
- La API sí bloquea una reseña si el `reviewer_id` coincide con el `artist_id` del track.

### Recorrido de la interfaz implementada

La aplicación usa `BrowserRouter`; no hay un sistema de rutas separado ni páginas adicionales.

| Ruta | Pantalla | Flujo disponible |
|---|---|---|
| `/` | Redirección a `/reviews` | `Navigate` reemplaza la ruta actual por `/reviews`. |
| `/reviews` | Reseñas / Evaluar | Carga reseñas y tracks; permite crear y editar reseñas, y eliminar reseñas con confirmación. |
| `/tracks` | Tracks / Maquetas | Carga y filtra tracks; permite crear, editar y cambiar su estado entre pendiente, aprobado y rechazado. |
| Cualquier otra ruta | Redirección a `/reviews` | La ruta comodín no muestra una página 404. |

#### Reseñas / Evaluar

1. `ReviewList` solicita `GET /api/reviews`. Mientras espera, muestra un indicador de carga.
2. Si la petición falla, muestra un mensaje genérico y un botón para reintentar. Si la respuesta está vacía, muestra un estado vacío.
3. La forma carga tracks para el selector. El selector usa sus UUID reales; se desactiva mientras carga o si no hay tracks.
4. La persona elige una calificación de 1 a 10, escribe `reviewer_id`, zona y crítica constructiva, y envía la reseña.
5. Se usa `POST` para crear o `PATCH` para editar. Si la API rechaza la operación, el formulario muestra el mensaje de respuesta cuando existe.
6. Al guardar, la página vuelve a cargar la lista y muestra una notificación temporal de éxito.
7. En cada reseña se puede editar o eliminar. El borrado pide confirmación; tras completarse, la lista se vuelve a cargar.

La lista muestra el ID del track, no su título. El formulario no ofrece selección de perfil oyente ni valida que el perfil tenga rol `listener`.

#### Tracks / Maquetas

1. `TrackList` solicita `GET /api/tracks`, muestra carga, error con reintento o un estado vacío.
2. La lista se puede filtrar localmente por todos, aprobados o pendientes. Los rechazados aparecen en “Todos”, pero no tienen un filtro propio.
3. `TrackForm` permite elegir un artista de una lista fija, y completar título, género, zona, URL de audio y duración.
4. El navegador exige los campos marcados como obligatorios; el formulario también exige que la duración sea un entero entre 30 y 60 segundos.
5. El guardado crea o actualiza el track. La interfaz vuelve a cargar la lista y muestra una notificación temporal.
6. Cada fila permite editar y cambiar el estado: “Aprobar” aplica `approved`; “Pausar / Rechazar” aplica `rejected`.

Aunque el service tiene una función `remove`, la pantalla de tracks no muestra una acción de borrado. Tampoco reproduce el audio: solo captura y muestra `audio_url` como dato.

### Reglas efectivamente activas y diferencias con el diseño

| Regla o capacidad | Estado en el código |
|---|---|
| Roles de perfil | `Profile.roles` es un array del enum Prisma; admite `artist`, `listener` o ambos. |
| Estado de track | Enum `pending`, `approved`, `rejected`; el valor predeterminado de la base es `pending`. |
| Duración de track | El formulario exige de 30 a 60 segundos enteros. El controller solo comprueba que el valor sea numérico, finito y mayor que cero; no impone el rango 30–60 ni valida explícitamente que sea entero, aunque la columna es `INTEGER`. |
| Estado al crear track | El controller valida un `status` recibido, pero el modelo lo elimina antes del `INSERT`; la base asigna `pending`. |
| Reseña del propio track | El controller rechaza que `reviewer_id` sea igual al `artist_id` del track. |
| Calificación | El controller valida un entero entre 1 y 10. |
| Relaciones | Las claves foráneas requieren perfiles y tracks existentes; la migración usa `ON DELETE RESTRICT`. |
| Edad mínima de 18 años | Solo aparece en `backend/docs/modelo-datos.md`; no hay validación en el controller, esquema ni formulario. |
| Contador de reseñas | `review_count` tiene default `0`, pero crear o borrar reseñas no lo recalcula ni lo incrementa. |
| Descubrimiento ciego, exposición justa, reproducción y revelación de identidad | Aparecen en el documento de diseño y prototipos estáticos; no están conectados a la app React ni a endpoints. |

Hay además una incompatibilidad concreta en el formulario de tracks: sus opciones de artista envían los textos `profile-01` y `profile-02`, pero el campo de base de datos es UUID. El seed usa esos textos como claves internas que traduce a UUID; la API no hace esa traducción, por lo que el alta desde esas opciones puede fallar en Prisma.

## 2. Stack tecnológico y arquitectura

Las versiones indicadas son los rangos declarados en los `package.json`; el repositorio no fija una versión de Node.js mediante `engines` o `.nvmrc`.

| Área | Tecnología y versión declarada |
|---|---|
| Backend raíz | Node.js con ES modules; Express `^4.21.1`; CORS `^2.8.5`; dotenv `^16.4.5`; jose `^6.3.1` para validar JWT. |
| Backend de datos en `backend/` | Prisma y `@prisma/client` `^7.0.0`; `@prisma/adapter-pg` `^7.0.0`; PostgreSQL driver `pg` `^8.16.3`; Express `^4.21.1`; CORS `^2.8.5`; dotenv `^16.4.5`; `tsx` `^4.20.6`. |
| Frontend | React y React DOM `^18.3.1`; React Router DOM `^7.18.7`; Axios `^1.7.9`; Vite `^6.0.5`; plugin React `^4.3.4`; Tailwind CSS `^4.3.5`; plugin Tailwind para Vite `^4.3.5`. |
| Persistencia | PostgreSQL, gestionado mediante Prisma ORM y `PrismaPg` adapter. |

### Flujo de datos

```text
React (rutas, formularios y listas)
        │
        ▼
services/*.service.js ──► services/api.js (Axios)
                                │
             local: Vite proxy /api → http://localhost:3000
             deploy: VITE_API_URL + /api
                                │
                                ▼
                    Express raíz: /api
                      ├─ routes/
                      ├─ middlewares/ (Supabase auth)
                      ├─ controllers/
                      └─ models/
                                │
                                ▼
                  Prisma Client + PrismaPg
                                │
                                ▼
                         PostgreSQL
```

Los services devuelven `res.data.data`, es decir, desempaquetan el envelope JSON del servidor. El cliente Axios se configura en `frontend/src/services/api.js`; `frontend/src/config.js` lee `VITE_API_URL`, quita una barra final y, si no hay variable, mantiene una URL relativa `/api` compatible con el proxy local.

### Dos entrypoints de backend

El repositorio contiene dos aplicaciones Express distintas:

1. **API CRUD principal, desde la raíz:** `index.js` carga `src/app.js`. Monta health, tracks y reviews. Usa el puerto `process.env.PORT` o `3000`.
2. **Servidor dentro de `backend/`:** `backend/index.js` carga `backend/src/app.js`, cuyo router solo contiene `GET /api/health`. No monta los controladores CRUD de la raíz.

Ambos `package.json` tienen scripts `start` y `dev`; el resultado depende del directorio desde donde se ejecutan. Para exponer las rutas CRUD hay que iniciar el servidor desde la raíz. Los modelos CRUD de la raíz importan Prisma desde `backend/src/lib/prisma.js`.

### Estructura relevante

```text
.
├── index.js                         # Entry point de la API CRUD de la raíz
├── package.json / package-lock.json # Scripts y dependencias del servidor raíz
├── src/
│   ├── app.js                       # Express, JSON, CORS y montaje en /api
│   ├── routes/
│   │   ├── index.routes.js          # Health y montaje de tracks/reviews
│   │   ├── tracks.routes.js         # Rutas CRUD de tracks
│   │   └── reviews.routes.js        # Rutas CRUD de reseñas
│   ├── controllers/
│   │   ├── tracks.controller.js     # Validación y handlers HTTP de tracks
│   │   └── reviews.controller.js   # Validación y handlers HTTP de reseñas
│   ├── middlewares/
│   │   └── auth.middleware.js       # Verifica JWT, aprovisiona perfil y fija req.user
│   └── models/
│       ├── tracks.model.js          # Persistencia de tracks
│       └── reviews.model.js         # Persistencia de reseñas
├── backend/
│   ├── index.js                     # Entry point alternativo, health-only
│   ├── package.json / package-lock.json
│   ├── prisma.config.ts             # URL directa y configuración de seed
│   ├── docs/modelo-datos.md         # Reglas y modelo propuestos; algunas no están activas
│   ├── prisma/
│   │   ├── schema.prisma            # Modelo declarativo Prisma
│   │   ├── seed.js                  # Datos demo mediante upsert transaccional
│   │   └── migrations/              # SQL inicial y lock de PostgreSQL
│   └── src/
│       ├── app.js                   # Express del backend health-only
│       ├── routes/index.routes.js   # Solo /health
│       ├── lib/prisma.js            # PrismaPg y conexión con DATABASE_URL
│       ├── lib/serialize.js         # Validación de UUID y serialización
│       ├── controllers/.gitkeep     # Sin controllers implementados en este subproyecto
│       └── models/.gitkeep          # Sin models implementados en este subproyecto
├── frontend/
│   ├── package.json / package-lock.json
│   ├── index.html                   # Shell HTML, fuentes externas y #root
│   ├── vite.config.js               # React, Tailwind y proxy local de /api
│   ├── .env.example                 # Ejemplo local de VITE_API_URL
│   ├── src/
│   │   ├── main.jsx                 # Montaje React y BrowserRouter
│   │   ├── App.jsx                  # Layout y rutas /reviews y /tracks
│   │   ├── index.css                # Tema, tokens Tailwind y estilos base
│   │   ├── config.js                # URL base del backend
│   │   ├── components/
│   │   │   ├── TrackForm.jsx / TrackList.jsx
│   │   │   └── ReviewForm.jsx / ReviewList.jsx
│   │   └── services/
│   │       ├── api.js               # Cliente Axios compartido
│   │       ├── tracks.service.js
│   │       └── reviews.service.js
│   ├── design.md/DESIGN.md          # Especificación visual/conceptual
│   └── screens/                     # HTML y capturas de cuatro prototipos estáticos
└── .gitignore                       # Secretos locales, dependencias y artefactos generados
```

`backend/src/generated/prisma/` contiene el cliente Prisma generado por `prisma generate`; no es código fuente manual. El esquema configura su salida en esa ruta.

## 3. Modelo de datos y persistencia

El esquema está en `backend/prisma/schema.prisma`; la migración inicial es la fuente SQL para las restricciones concretas de PostgreSQL.

### Entidades

| Tabla | Campo | Tipo / default | Notas |
|---|---|---|---|
| `profiles` | `id` | UUID, `gen_random_uuid()` | PK. |
| `profiles` | `name` | TEXT | Obligatorio. |
| `profiles` | `birth_date` | DATE | Obligatorio; sin validación de edad en el código. |
| `profiles` | `zone` | TEXT | Obligatorio. |
| `profiles` | `roles` | enum `role`[] | `artist`, `listener` o ambos; default `[listener]`. |
| `tracks` | `id` | UUID, `gen_random_uuid()` | PK. |
| `tracks` | `artist_id` | UUID | FK a `profiles.id`. |
| `tracks` | `title`, `genre`, `zone`, `audio_url` | TEXT | Obligatorios. |
| `tracks` | `duration_sec` | INTEGER | Obligatorio. |
| `tracks` | `review_count` | INTEGER, default `0` | No se sincroniza automáticamente con reseñas. |
| `tracks` | `status` | enum `status`, default `pending` | `pending`, `approved`, `rejected`. |
| `tracks` | `created_at` | TIMESTAMPTZ, `now()` | Fecha de creación. |
| `reviews` | `id` | UUID, `gen_random_uuid()` | PK. |
| `reviews` | `track_id` | UUID | FK a `tracks.id`. |
| `reviews` | `reviewer_id` | UUID | FK a `profiles.id`. |
| `reviews` | `rating_normalized` | INTEGER | Obligatorio. El rango 1–10 se valida en controller. |
| `reviews` | `comment`, `reviewer_zone` | TEXT | Obligatorios por esquema. |
| `reviews` | `created_at` | TIMESTAMPTZ, `now()` | Fecha de creación. |

Enums:

- `role`: `artist`, `listener` (guardados en el array `Profile.roles`).
- `status`: `pending`, `approved`, `rejected`.

### Relaciones y borrado

```text
Profile 1 ───── N Track
Profile 1 ───── N Review
Track   1 ───── N Review
```

Las tres claves foráneas están en la migración con `ON DELETE RESTRICT ON UPDATE CASCADE`. El esquema no declara `onDelete` explícitamente. Por ello, un perfil o track referenciado no se elimina en cascada; la API no transforma de forma específica un error de restricción de base de datos.

### Seed

Desde `backend/`, `npm run db:seed` ejecuta `prisma db seed`; `prisma.config.ts` configura `tsx prisma/seed.js`. El seed:

- Usa `SEED_USER_ID` o el UUID de demo `00000000-0000-4000-8000-000000000001` para el perfil artista.
- Define cuatro perfiles en total: uno artista y tres oyentes con UUIDs fijos.
- Crea dos tracks de ejemplo y tres reseñas del primer track.
- Ejecuta upserts de perfiles, tracks y reseñas dentro de una transacción, por lo que los IDs fijos permiten repetirlo.
- Comprueba el formato UUID de `SEED_USER_ID` y que no colisione con los IDs fijos de los oyentes.
- Usa `DATABASE_URL` para Prisma runtime y la configuración CLI de Prisma usa `DIRECT_URL`.

`profile-01`, `profile-02`, `track-01`, etc. son claves locales del objeto del seed, no UUIDs que la API traduzca automáticamente. En particular, los dos alias de artista apuntan al mismo UUID configurado para `SEED_USER_ID`.

### UUIDs, serialización y errores

`backend/src/lib/serialize.js` valida formato UUID antes de consultas por ID. Los IDs inválidos y los IDs válidos que no existen terminan como `null` en el modelo; los controllers responden 404 en ambos casos. El modelo también convierte el error Prisma `P2025` de update/delete en `null`.

Los serializadores exponen solo los campos definidos para cada entidad. Los timestamps de track/review se convierten a ISO-8601; `formatDate` serializa `birth_date` como `YYYY-MM-DD`. El serializador de Profile existe, aunque actualmente no hay endpoints que lo usen.

El seed no es una migración: antes de cargar datos, la base debe tener aplicadas las migraciones Prisma. No hay un script de test o de migrate declarado en `package.json`.

## 4. Contrato de API

La API CRUD principal monta las rutas bajo `/api`. `GET /api/health` es la única ruta exenta de autenticación; las demás requieren `Authorization: Bearer <access_token>` de Supabase. Se verifica firma mediante JWKS, `issuer = <SUPABASE_URL>/auth/v1` y `audience = authenticated`. Ante un token válido se aprovisiona/actualiza el perfil desde `user_metadata` (`name`, `birth_date`, `zone`, `roles`) y se asigna `req.user.id`.

En desarrollo, si `SUPABASE_URL` no está definida, el middleware usa `SEED_USER_ID` (o el UUID de artista del seed). En producción se requiere `NODE_ENV=production` y `SUPABASE_URL`; si falta, el proceso falla al arrancar. Una metadata incompleta responde `422`.

Todas las respuestas manejadas por la aplicación usan:

```json
{ "status": "ok", "data": "..." }
```

Los errores de validación o recursos inexistentes usan:

```json
{ "status": "error", "message": "..." }
```

No hay middleware central de errores ni envelope garantizado para fallos de conexión, restricciones de FK u otros errores internos.

| Método | Ruta | Query / body | Validaciones y comportamiento | Respuesta explícita |
|---|---|---|---|---|
| GET | `/api/health` | — | No consulta la base. | `200`, `{ status: "ok" }`. |
| GET | `/api/tracks` | — | Devuelve tracks del usuario (`artist_id = req.user.id`) ordenados por fecha ascendente. | `200`, `data` es un array; `401` sin token. |
| GET | `/api/tracks/:id` | `id` UUID | Solo encuentra tracks cuyo `artist_id` coincide con el usuario; IDs ajenos e inexistentes responden igual. | `200`, `404` o `401`. |
| POST | `/api/tracks` | JSON: `title`, `genre`, `zone`, `audio_url`, `duration_sec`; `status` opcional | `artist_id` del body se ignora y se asigna desde `req.user.id`. Duración numérica finita y `> 0`; `status`, si se envía, se valida pero se elimina al crear, así que queda `pending`. | `201`, `400` o `401`. |
| PATCH | `/api/tracks/:id` | JSON parcial | Solo actualiza tracks propios. `artist_id` del body se ignora; duración debe seguir siendo `> 0` y status pertenecer al enum. | `200`, `400`, `404` o `401`. |
| DELETE | `/api/tracks/:id` | `id` UUID | Solo elimina tracks propios; reviews asociadas pueden impedir el borrado por FK `RESTRICT`. | `200`, `404` o `401`; la restricción no tiene manejo específico. |
| GET | `/api/reviews` | Query opcional `trackId` | Devuelve reseñas escritas por el usuario o de tracks propios; el filtro `trackId` se aplica después. | `200`, array posiblemente vacío, o `401`. |
| GET | `/api/reviews/:id` | `id` UUID | El autor o artista propietario del track puede leerla; usuarios ajenos reciben 404. | `200`, `404` o `401`. |
| POST | `/api/reviews` | JSON: `track_id`, `rating_normalized`, `reviewer_zone`, `comment` | `reviewer_id` del body se ignora y se asigna desde `req.user.id`. Valida rating 1–10, track existente y que no sea propio. | `201`, `400`, `404` o `401`. |
| PATCH | `/api/reviews/:id` | JSON parcial | Solo el autor puede editar; `reviewer_id` y `track_id` enviados se ignoran. El artista dueño del track puede leer, no editar. | `200`, `400`, `404` o `401`. |
| DELETE | `/api/reviews/:id` | `id` UUID | Solo el autor puede borrar; un ID ajeno responde 404. | `200`, `404` o `401`. |

No existen rutas para feed, subida de audio ni reproducción. La autenticación se verifica en el backend, pero el frontend actual aún no obtiene ni envía el access token. El servidor `backend/` alternativo solo implementa `GET /api/health`; no expone las rutas CRUD de esta tabla.

## 5. Arquitectura del frontend y flujo de datos

### Rutas y layout

`frontend/src/main.jsx` monta React dentro de `BrowserRouter` y carga `App.jsx` e `index.css`. `App.jsx` define el layout compartido:

- Header fijo con marca GARASH y etiqueta “Música local”.
- Área principal con `Outlet`.
- Navegación fija inferior con enlaces a “Reseñas / Evaluar” y “Tracks / Maquetas”.
- Notificación de éxito temporal (3 segundos) al guardar, eliminar o cambiar estado.
- Ruta inicial y rutas desconocidas redirigidas a `/reviews`.

### Services y sincronización

`src/config.js` obtiene `VITE_API_URL`; `services/api.js` crea un cliente Axios con base `${API_URL}/api`. `tracks.service.js` y `reviews.service.js` mantienen funciones `getAll`, `getById`, `create`, `update` y `remove`; usan GET/POST/PATCH/DELETE y desempaquetan `res.data.data`. El listado de reseñas admite `trackId` opcional.

La sincronización tras mutaciones se hace con props `refreshTrigger`: al guardar o borrar, la página incrementa el contador y las listas vuelven a ejecutar su `useEffect`. Los efectos usan una bandera `isCurrent` para no actualizar estado después de desmontarse.

### Componentes y estado

| Componente | Estado / efectos | Service y comportamiento |
|---|---|---|
| `TrackForm` | Formulario, error y `saving`; no usa `useEffect`. Inicializa los campos desde `editando`. | `create` o `update`; valida localmente duración entera 30–60; muestra errores del API y llama `onSaved`. |
| `TrackList` | Tracks, `loading`, error de carga, error de acción, filtro, ID que se actualiza y contador de reintento; carga con `useEffect`. | `getAll`, `update` de status. Presenta carga, reintento, lista vacía, filtros y botones de editar/aprobar/rechazar. No consume `remove`. |
| `ReviewForm` | Reseña, tracks, `loadingTracks`, error y `saving`; carga tracks con `useEffect` cuando cambia `refreshTrigger`. | `getAllTracks`, `create` o `update`; valida que haya rating seleccionado; la entrada HTML exige track, reviewer, zona y comentario. |
| `ReviewList` | Reseñas, `loading`, error de carga, error de acción, ID en borrado y contador de reintento; carga con `useEffect`. | `getAll`, `remove`; usa `window.confirm`, permite editar y recargar tras borrar. |
| `App.jsx` | Estado de edición, contadores de recarga y mensaje de éxito. Un `useRef` guarda el timeout y `useEffect` lo limpia al desmontar. | Coordina formularios/listas y el layout; no llama directamente al backend. |

`TrackList` y `ReviewList` muestran un error de carga genérico, aunque permiten reintentar. Los errores de mutación usan el mensaje del servidor cuando está presente. No hay una capa global de estado, caché ni interceptores Axios.

### Diseño visual

`index.css` integra Tailwind CSS 4 con `@theme` y tokens para superficies oscuras, texto, primarios ámbar, acentos secundarios y terciarios cian, tipografías Plus Jakarta Sans e Inter, radios y espaciado. El estilo usa fondos oscuros, tarjetas, bordes sutiles, estados de foco y controles de alto táctil. `index.html` carga Inter, Plus Jakarta Sans y Material Symbols desde Google Fonts.

`frontend/design.md/DESIGN.md` documenta una visión visual más amplia. Los directorios bajo `frontend/screens/` contienen cuatro HTML y capturas estáticas: descubrimiento ciego, cola de exposición justa, perfil de artista revelado y evaluación obligatoria. Son prototipos de diseño, no rutas ni componentes de la aplicación actual.

Aunque el proyecto se describe como PWA en el diseño, en los archivos actuales no hay manifest, service worker ni configuración de instalación/offline. Tampoco está implementado el reproductor flotante que describe el documento de diseño.

## 6. Ejecución local y estado actual

### Requisitos y variables

Se necesita Node.js/npm compatibles con las dependencias de los manifests y una base PostgreSQL. El repositorio no fija versión de Node.

En `backend/.env` (no versionar) se necesitan:

- `DATABASE_URL`: conexión usada por el Prisma runtime.
- `DIRECT_URL`: conexión directa usada por Prisma CLI a través de `prisma.config.ts`.
- `PORT`: opcional; el servidor raíz usa `3000` si no está definido.
- `SEED_USER_ID`: opcional; UUID del artista seed.
- `SUPABASE_URL`: opcional en desarrollo (sin él se usa el usuario seed), obligatorio en producción. El backend valida claims `user_metadata` con `name`, `birth_date`, `zone` y `roles`.
- `NODE_ENV=production`: debe estar configurado en producción para que el backend falle al iniciar si falta `SUPABASE_URL`.

En `frontend/.env` se puede definir `VITE_API_URL`. `frontend/.env.example` propone `http://localhost:3000`. Si se omite, el cliente usa `/api` y el proxy de Vite lo envía a `http://localhost:3000`. En producción, debe configurarse durante el build con el origen del backend, sin agregar `/api` al valor porque el cliente lo añade.

### Preparar datos y arrancar la API CRUD

Desde la raíz del repositorio:

```sh
npm install
cd backend
npm install
npx prisma generate
npx prisma migrate deploy
npm run db:seed
cd ..
npm run dev
```

El servidor CRUD raíz queda en `http://localhost:3000` por defecto. El entrypoint raíz también tiene `npm start` (`node index.js`); `npm run dev` usa `node --watch index.js`.

Para levantar **solo** el servidor alternativo health-only, ejecutar `npm install` y `npm run dev` desde `backend/`. Ese proceso también usa el puerto 3000 por defecto, así que no debe correr a la vez que la API CRUD en el mismo puerto.

### Arrancar el frontend

En otra terminal:

```sh
cd frontend
npm install
npm run dev
```

Vite usa su puerto predeterminado (habitualmente `5173`) y proxy para `/api` a `http://localhost:3000`. Scripts adicionales:

```sh
npm run build
npm run preview
```

No hay scripts de test o lint declarados en los manifests.

### Estado honesto: conectado vs. pendiente

**Conectado en código:**

- CRUD de tracks y reseñas entre la app React, los services Axios, el servidor Express raíz, Prisma y PostgreSQL.
- Validaciones básicas de la API para campos requeridos, estado, rating, track referenciado y auto-reseña.
- Carga, filtros locales de estado para tracks, edición, notificaciones y estados de carga/error/empty.
- Persistencia de profiles, tracks y reviews en el esquema y datos reproducibles mediante seed.

**Limitaciones o trabajo pendiente observado:**

- El subproyecto `backend/` expone solo health; la API CRUD está en el servidor de la raíz.
- La opción de artista del formulario envía `profile-01`/`profile-02`, no los UUIDs que espera PostgreSQL/API.
- La duración 30–60 se valida solo en el navegador; el controller no impone ese rango ni verifica explícitamente que sea entero.
- `review_count` no se recalcula al crear o eliminar reseñas.
- No hay UI para eliminar tracks aunque el endpoint y service existen.
- No hay gestión de perfiles, login, permisos, roles activos en UI, búsqueda por zona ni feed.
- No hay reproducción/subida de audio ni algoritmo de descubrimiento o exposición justa.
- La edad mínima de 18 años y otras reglas de `backend/docs/modelo-datos.md` no están implementadas.
- Los prototipos de `frontend/screens/` y varias capacidades descritas en `DESIGN.md` no están integrados a las rutas React.
