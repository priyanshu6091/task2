# Password Validator (MERN-style)

This project provides a small password-strength validator implemented with an Express API (server) and a React (Vite) client. The validator scores passwords and gives labels: Weak, Good, Very Good, Strong, Excellent.

Folders:
- `server` — Express API (POST `/api/validate`) on port `5000`.
- `client` — Vite + React app (dev on port `5173` by default).

Quick start

1. Install server deps and start server:

```bash
cd server
npm install
npm start
```

2. In another terminal, run the client:

```bash
cd client
npm install
npm run dev
```

Open the browser at the `vite` dev URL (usually `http://localhost:5173`).

Notes
- The client includes a local evaluator for instant feedback, and the server provides a matching `/api/validate` endpoint if you want to evaluate on the server.
- This is a minimal MERN-style scaffold; MongoDB is not required for password evaluation but can be added if you want to store password check logs or users.
