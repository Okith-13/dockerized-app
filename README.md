# Dockerized Full Stack App

A simple full-stack task manager built with **React** (frontend) and **Node.js / Express** (backend), fully containerized with **Docker** and orchestrated with **Docker Compose**.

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
git clone https://github.com/Okith-13/dockerized-app.git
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
