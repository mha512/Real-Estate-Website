<<<<<<< HEAD
# Real-Estate-Website
=======
# Property. — Premium Real Estate Website (MERN Stack)

A full-stack MERN real estate platform combining a clean blue-sky property search experience with editorial luxury layouts, smooth Framer Motion animations, and an Express + MongoDB REST API (with automatic Demo Mode fallback).

## Project Structure

```text
Real Estate Website/
├── client/          # React 18 + Vite + Tailwind CSS + Framer Motion
├── server/          # Node.js + Express + Mongoose REST API
├── progress.md      # Development progress tracker
└── README.md
```

## Quick Start

### 1. Start the Backend Server

```bash
cd server
npm install
# Optional: create .env from .env.example to connect MongoDB
npm run dev
```

The API runs on `http://localhost:5000`. If `MONGODB_URI` is not configured or MongoDB is offline, the server automatically runs in **Demo Mode** with realistic seeded properties and in-memory inquiry persistence.

### 2. Start the Frontend Client

```bash
cd client
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` and proxies `/api/*` requests to `http://localhost:5000`.

## API Endpoints

- `GET /api/health` — Server status and active storage mode (`mongodb` or `demo`)
- `GET /api/properties` — Filter by `listingType`, `category`, `location`, `search`, `minPrice`, `maxPrice`, `bedrooms`, `bathrooms`, `featured`, `project`, `sort`
- `GET /api/properties/:id` — Single property details + similar properties
- `GET /api/properties/agents` — Directory of real estate advisors
- `POST /api/inquiries` — Submit property viewing or general contact inquiries
>>>>>>> 5a95ab1 (feat: build complete MERN stack real estate website)
