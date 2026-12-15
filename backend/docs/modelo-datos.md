# Modelo de datos de Garash

Modelo auditado para el MVP de descubrimiento musical hiperlocal. `tracks` es la entidad principal: cada track pertenece a un perfil artista y puede recibir reseñas.

## `profiles`

| Campo | Tipo | Reglas |
|---|---|---|
| `id` | UUID | Clave primaria |
| `name` | TEXT | Nombre del perfil |
| `birth_date` | DATE | La persona debe tener 18 años o más |
| `zone` | TEXT | Zona de residencia o actividad local |
| `roles` | ENUM[] | Uno o ambos valores: `artist`, `listener` |

## `tracks`

| Campo | Tipo | Reglas |
|---|---|---|
| `id` | UUID | Clave primaria |
| `artist_id` | UUID | Clave foránea a `profiles.id`; perfil con rol `artist` |
| `title` | TEXT | Título del track |
| `genre` | TEXT | Género musical |
| `zone` | TEXT | Zona local del track |
| `audio_url` | TEXT | URL del fragmento de audio |
| `duration_sec` | INTEGER | Duración entre 30 y 60 segundos, inclusive |
| `review_count` | INTEGER | Contador de reseñas; valor inicial `0` |
| `status` | ENUM | `pending`, `approved` o `rejected`; valor inicial `pending` |
| `created_at` | TIMESTAMPTZ | Fecha y hora de creación |

## `reviews`

| Campo | Tipo | Reglas |
|---|---|---|
| `id` | UUID | Clave primaria |
| `track_id` | UUID | Clave foránea a `tracks.id` |
| `reviewer_id` | UUID | Clave foránea a `profiles.id` |
| `rating_normalized` | INTEGER | Entero entre 1 y 10, inclusive |
| `comment` | TEXT | Comentario con retroalimentación |
| `reviewer_zone` | TEXT | Zona del perfil que reseña |
| `created_at` | TIMESTAMPTZ | Fecha y hora de creación |

## Reglas de negocio

- Solo se registran perfiles de personas mayores de 18 años.
- Un perfil puede tener ambos roles: `artist` y `listener`.
- Los fragmentos de audio de los tracks duran entre 30 y 60 segundos, inclusive.
- Los tracks comienzan en estado `pending`; los estados permitidos son `pending`, `approved` y `rejected`.
- Una reseña referencia un track existente y un perfil existente.
- `rating_normalized` debe ser un entero del 1 al 10.
- La persona artista no puede reseñar su propio track: `tracks.artist_id !== reviews.reviewer_id`.
