# How to Run BlogVerse (Backend + Frontend)

## Prerequisites

- **Node.js** (v16 or newer) — [nodejs.org](https://nodejs.org)
- **MongoDB** running locally (default: `mongodb://localhost:27017`)

---

## 1. Start MongoDB

Make sure MongoDB is running on your machine.

- **Windows:** Start MongoDB service or run `mongod`
- **Mac:** `brew services start mongodb-community` or `mongod`
- **Or use:** [MongoDB Atlas](https://www.mongodb.com/atlas) and put the connection string in backend `.env`

---

## 2. Run the Backend

Open a terminal:

```bash
cd ProjectBackend
```

**First time only — install dependencies:**

```bash
npm install
```

**First time only — create `.env` file** (copy from `.env.example` and edit if needed):

```bash
# On Windows (PowerShell):
copy .env.example .env

# Then edit .env and set:
# MONGODB_URI=mongodb://localhost:27017/blogverse
# PORT=5000
# JWT_SECRET=your_secret_key_at_least_32_chars
# JWT_EXPIRE=7d
```

**Start the backend:**

```bash
npm run dev
```

You should see:

- `MongoDB connected`
- `Server running on port 5000`

Leave this terminal open. Backend API: **http://localhost:5000**

---

## 3. Run the Frontend

Open a **second** terminal:

```bash
cd "FrontEnd(DashBoard)/app"
```

**First time only — install dependencies:**

```bash
npm install
```

**Start the frontend:**

```bash
npm run dev
```

You should see something like:

- `Local: http://localhost:5173/` (or another port)

Open that URL in your browser. The dashboard will talk to the backend at `http://localhost:5000/api`.

---

## Quick Reference

| What              | Command           | Where                    |
|-------------------|-------------------|--------------------------|
| Backend (API)     | `npm run dev`     | `ProjectBackend`         |
| Frontend (UI)     | `npm run dev`     | `FrontEnd(DashBoard)/app`|
| Backend port      | 5000              | http://localhost:5000   |
| Frontend port     | 5173 (Vite default) | http://localhost:5173 |

---

## Order to Start

1. Start **MongoDB**
2. Start **Backend** (`ProjectBackend` → `npm run dev`)
3. Start **Frontend** (`FrontEnd(DashBoard)/app` → `npm run dev`)
4. Open **http://localhost:5173** in the browser

---

## Troubleshooting

- **"MongoDB connection error"** — Start MongoDB or fix `MONGODB_URI` in `ProjectBackend/.env`
- **"Port 5000 already in use"** — Change `PORT=5001` in `ProjectBackend/.env`
- **Frontend can't reach API** — Ensure backend is running and `FrontEnd(DashBoard)/app/.env` has:
  - `VITE_APP_API_URL=http://localhost:5000/api`
