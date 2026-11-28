# PoliSci Quiz

A full-stack Political Science quiz web app. Users enter their name, answer questions on politics and the Indian Constitution, get a score, and see a leaderboard.

## Tech Stack
- Frontend: HTML, CSS, JavaScript (hosted on Cloudflare Pages)
- Backend: Node.js, Express, CORS (hosted on Render)

## Project Structure
- `frontend/` : UI (index.html, style.css, script.js, config.js)
- `backend/` : REST API (server.js)

## API Endpoints
- `GET /api/questions` : returns quiz questions
- `POST /api/submit` : takes `{name, answers}`, returns score
- `GET /api/leaderboard` : returns top 10 scores

## How to Run Locally
1. Backend:
   ```
   cd backend
   npm install
   npm start
   ```
   Runs on http://localhost:3000
2. Frontend: open `frontend/index.html` in a browser (or use VS Code Live Server).
   Make sure `API_URL` in `frontend/config.js` is `http://localhost:3000`.

## Deployment
- Frontend: Cloudflare Pages (root directory `frontend`, no build command)
- Backend: Render Web Service (root directory `backend`, start command `npm start`)
- After deploying, set `API_URL` in `frontend/config.js` to the Render URL.
