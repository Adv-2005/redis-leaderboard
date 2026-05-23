# Real-Time Leaderboard System

A scalable real-time leaderboard application built using:

* Next.js
* Express.js
* Redis
* Socket.IO
* Docker
* ioredis

This project demonstrates how real-world live ranking systems work using Redis Sorted Sets and WebSockets.

---

# Features

* Real-time live leaderboard updates
* Redis Sorted Sets (`ZSET`)
* Instant rank updates using Socket.IO
* REST API for updating scores
* Dockerized Redis setup
* Next.js frontend
* Express backend
* Player rank retrieval
* Persistent Redis storage using Docker volumes

---

# Tech Stack

## Frontend

* Next.js
* React
* Socket.IO Client
* Tailwind CSS

## Backend

* Node.js
* Express.js
* Socket.IO
* ioredis

## Database / Cache

* Redis

## DevOps

* Docker
* Docker Compose

---

# System Architecture

```text
Next.js Frontend
        ↓
Socket.IO Client
        ↓
Express + Socket.IO Backend
        ↓
Redis
```

---

# How It Works

1. A client sends a score update request
2. Backend updates Redis leaderboard using `ZINCRBY`
3. Backend fetches latest leaderboard
4. Socket.IO broadcasts update to all connected clients
5. Frontend instantly updates UI without refresh

---

# Redis Commands Used

## Increment score

```redis
ZINCRBY leaderboard 50 player1
```

## Get top players

```redis
ZREVRANGE leaderboard 0 9 WITHSCORES
```

## Get player rank

```redis
ZREVRANK leaderboard player1
```

---

# Folder Structure

```text
project/
│
├── backend/
│   ├── index.js
│   └── package.json
│
├── frontend/
│   ├── app/
│   ├── components/
│   └── package.json
│
└── docker-compose.yml
```

---

# Setup Instructions

## 1. Clone Repository

```bash
git clone <repo-url>
cd <repo-name>
```

---

# Backend Setup

## Install dependencies

```bash
npm install
```

## Start Redis using Docker

```bash
docker compose up -d
```

## Start backend server

```bash
node index.js
```

Backend runs on:

```text
http://localhost:4000
```

---

# Frontend Setup

## Install dependencies

```bash
npm install
```

## Run frontend

```bash
npm run dev
```

Frontend runs on:

```text
http://localhost:3000
```

---

# API Endpoints

## Update Player Score

### POST

```text
/leaderboard/score
```

### Body

```json
{
  "playerId": "adii",
  "score": 50
}
```

---

## Get Leaderboard

### GET

```text
/leaderboard
```

---

## Get Player Rank

### GET

```text
/leaderboard/rank/:userid
```

---

# Example Flow

```text
POST /leaderboard/score
        ↓
Redis updated
        ↓
Socket.IO broadcast
        ↓
All clients receive update
        ↓
Leaderboard updates instantly
```

---

# Docker Compose

```yaml
services:
  redis:
    image: redis:latest
    container_name: redis
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
    command: ["redis-server", "--appendonly", "yes"]

volumes:
  redis_data:
```

---

# Future Improvements

* JWT Authentication
* Redis Pub/Sub scaling
* Pagination
* Tournament mode
* Daily/weekly leaderboards
* Player avatars
* Rate limiting
* Kubernetes deployment
* CI/CD pipeline
* Monitoring and logging

---

# Learning Outcomes

This project demonstrates:

* Real-time systems design
* WebSockets
* Redis Sorted Sets
* Event-driven architecture
* Full-stack communication
* Backend scalability concepts
* Docker containerization

---

# Author

Built by Aditya Varshney
