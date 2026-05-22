# Dockerized Full Stack App

A minimal full-stack task manager built with **React** (frontend) and **Node.js / Express** (backend), fully containerized with **Docker** and orchestrated with **Docker Compose**.

## Stack

| Layer     | Technology          |
|-----------|---------------------|
| Frontend  | React 18 + Nginx    |
| Backend   | Node.js + Express   |
| Container | Docker + Compose    |

## Architecture

```
Browser → http://localhost:3000
             │
         [frontend]        Nginx (port 80 inside container)
             │  /api/* proxy
         [backend]         Express (port 5000 inside container)
```

Both services share a Docker bridge network (`app-network`). Nginx proxies all `/api/*` requests to the backend, so the React app never needs to know the backend's host.

## Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (includes `docker compose`)

## Quick Start

```bash
# 1. Clone the repo
git clone <your-repo-url>
cd dockerized-app

# 2. Build and start all containers
docker compose up --build

# 3. Open the app
open http://localhost:3000
```

To run in the background:

```bash
docker compose up --build -d
```

## Available Endpoints

| Method | URL              | Description       |
|--------|------------------|-------------------|
| GET    | /api/health      | Health check      |
| GET    | /api/tasks       | List all tasks    |
| POST   | /api/tasks       | Create a task     |
| PATCH  | /api/tasks/:id   | Toggle task done  |
| DELETE | /api/tasks/:id   | Delete a task     |

## Useful Commands

```bash
# View running containers
docker compose ps

# View logs
docker compose logs -f

# View logs for one service
docker compose logs -f backend

# Stop everything
docker compose down

# Rebuild a single service
docker compose up --build backend

# Open a shell inside a container
docker compose exec backend sh
```

## Project Structure

```
.
├── docker-compose.yml
├── .gitignore
├── README.md
├── backend/
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── package.json
│   └── src/
│       └── index.js
└── frontend/
    ├── Dockerfile
    ├── .dockerignore
    ├── nginx.conf
    ├── package.json
    └── src/
        ├── index.js
        ├── index.css
        ├── App.js
        └── App.css
```

## What You Learn

- **Dockerfile** — multi-stage builds for both frontend and backend
- **Docker Compose** — multi-container orchestration with networking, health checks, and dependency ordering
- **Nginx reverse proxy** — serving a React SPA and proxying API requests
- **Container networking** — services communicating by name on a bridge network
- **Non-root containers** — running Node.js as a least-privilege user

## Extending This Project

- Add a **PostgreSQL** service to `docker-compose.yml` for persistent storage
- Add a `.env` file and use `env_file:` in Compose for secrets
- Push images to Docker Hub and deploy to a VPS or cloud
- Add a CI workflow (GitHub Actions) to build and test on every push
