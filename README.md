# Copa Mundial FIFA API

API REST con Node.js y Express que expone información sobre ediciones de la Copa Mundial de la FIFA.

## Requisitos

- Node.js 22+
- pnpm

## Instalación

```bash
pnpm install
```

## Poblar la base de datos

Este paso crea `data/mundiales.db` con las 6 ediciones del Mundial:

```bash
pnpm run seed
```

> Solo es necesario ejecutarlo una vez.

## Ejecutar el servidor

**Modo desarrollo** (con recarga automática):
```bash
pnpm run dev
```

**Modo producción:**
```bash
pnpm run start
```

El servidor queda escuchando en: `http://localhost:4321`

## Rutas disponibles

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/` | Información de la API |
| GET | `/mundiales` | Lista de slugs de todas las ediciones |
| GET | `/mundiales?include=full` | Lista completa con todos los datos |
| GET | `/mundial/:slug` | Edición específica por slug |
| GET | `/campeon/:pais` | Slugs de ediciones ganadas por ese país |
| GET | `/random` | Edición aleatoria |
| GET | `/search/:text` | Búsqueda por texto (mínimo 3 caracteres) |
| GET | `/imagenes/:imagen` | Imagen de una edición |

## Ejemplos con xh / httpie

```bash
xh GET :4321/mundiales
xh GET :4321/mundiales include==full
xh GET :4321/mundial/qatar-2022
xh GET :4321/mundial/inexistente
xh GET :4321/campeon/Argentina
xh GET :4321/random
xh GET :4321/search/final
xh GET :4321/search/ab
```

## Estructura del proyecto

```
├── index.js              # Servidor Express principal
├── .env                  # Variables de entorno (HOST, PORT)
├── data/
│   ├── mundiales.json    # Datos fuente
│   ├── CREATE.SQL        # Script de creación de tabla SQLite
│   ├── seed.js           # Script para poblar la BD
│   └── mundiales.js      # Capa repositorio (acceso a BD)
├── routes/
│   └── mundiales/
│       ├── getAll.js
│       ├── getBySlug.js
│       ├── getByCampeon.js
│       ├── random.js
│       ├── search.js
│       └── search.schema.js
└── public/
    └── covers/           # Imágenes SVG de cada edición
```

## Códigos de respuesta

| Código | Significado |
|--------|-------------|
| 200 | Éxito |
| 400 | Validación fallida (Zod) |
| 404 | Recurso o ruta no encontrada |

## Tecnologías

- **Node.js 22** — Runtime con SQLite nativo
- **Express** — Framework web
- **Zod** — Validación de datos
- **SQLite** (`node:sqlite`) — Base de datos

## Evidencia de pruebas

```bash
xh GET :4321/mundiales
```
![Evidencia](image.png)

```bash
xh GET :4321/mundiales include==full
```
![Evidencia](image-1.png)

```bash
xh GET :4321/mundial/qatar-2022
```
![Evidencia](image-2.png)

```bash
xh GET :4321/mundial/inexistente    # -> 404 JSON
```
![Evidencia](image-3.png)

```bash
xh GET :4321/campeon/Argentina
```
![Evidencia](image-4.png)

```bash
xh GET :4321/random
```
![Evidencia](image-5.png)

```bash
xh GET :4321/search/final
```
![Evidencia](image-6.png)

```bash
xh GET :4321/search/ab              # -> 400 JSON (minimo 3)
```
![Evidencia](image-7.png)