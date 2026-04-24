# Full-Stack Boilerplate

A minimal end-to-end boilerplate: **Next.js 14 (App Router)** + **Redux Toolkit** + **Node/Express** + **PostgreSQL**, all orchestrated with **Docker Compose**.

## Quick Start

```bash
cd fullstack-boilerplate
docker compose up --build
```

Then open **http://localhost:3001** in your browser.

## Project Structure

```
fullstack-boilerplate/
├── database/
│   └── init.sql          # Creates the `items` table + seed rows
├── backend/
│   ├── src/index.js      # Express server – GET /api/items, POST /api/items
│   ├── package.json
│   └── Dockerfile
├── frontend/
│   ├── app/
│   │   ├── layout.tsx    # Root layout (Redux Provider lives here)
│   │   ├── page.tsx      # Main page – list + add-item form
│   │   └── globals.css
│   ├── store/
│   │   ├── store.ts      # configureStore
│   │   └── itemsSlice.ts # Async thunks: fetchItems, addItem
│   ├── next.config.js    # API rewrite proxy → backend:4000
│   ├── Dockerfile
│   └── package.json
└── docker-compose.yml    # Wires everything together
```

## Services & Ports

| Service  | URL                        |
|----------|----------------------------|
| Frontend | http://localhost:3001      |
| Backend  | http://localhost:4000      |
| Postgres | localhost:5433             |

## API

| Method | Path        | Body          | Description      |
|--------|-------------|---------------|------------------|
| GET    | /api/items  | –             | List all items   |
| POST   | /api/items  | `{ "name" }` | Create new item  |

## How the request flow works

```
Browser → Next.js (3001) → rewrite → backend (4000) → PostgreSQL (5433)
```

The `next.config.js` rewrites `/api/*` to the backend container, so the
browser never needs to know the backend's address.
