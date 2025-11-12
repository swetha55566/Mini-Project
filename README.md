# React + Django Simple Auth (JWT)

Minimal registration & login using Django REST Framework + SimpleJWT and a React (Vite) front-end.

## Features
- Register with **full name**, **email**, **username**, **password** (full name is split into first/last on the server)
- Login via **JWT** (`/api/auth/login/`), token stored in `localStorage`
- Basic client-side validation and error handling
- No extra features beyond a simple, readable UI

---

## Backend setup (Django)
```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate   |  macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt

# Create project files/migrations DB
python manage.py migrate

# Run dev server
python manage.py runserver 0.0.0.0:8000
```
**API endpoints**
- `POST /api/auth/register/` → body: `{ full_name, email, username, password }`
- `POST /api/auth/login/` → body: `{ username, password }` → returns `{ access, refresh }`
- `POST /api/auth/refresh/` → body: `{ refresh }` → returns new `{ access }`

CORS is open for local development.

---

## Frontend setup (React + Vite)
```bash
cd frontend
npm install
npm run dev
```
App expects the backend at `http://127.0.0.1:8000` (configured in `src/services/api.js`).

---

## Folder structure
```
fullstack-auth/
├─ backend/
│  ├─ config/            # Django project
│  ├─ users/             # Registration + auth URLs
│  ├─ db.sqlite3         # Created after migrate
│  ├─ manage.py
│  └─ requirements.txt
└─ frontend/
   ├─ src/
   │  ├─ pages/          # Login / Register pages
   │  ├─ services/       # API client
   │  ├─ App.jsx
   │  ├─ main.jsx
   │  └─ styles.css
   ├─ index.html
   ├─ package.json
   └─ vite.config.js
```

---

## Testing quickly
1. Start **backend** (port 8000) and **frontend** (port 5173).
2. Open `http://localhost:5173` → Register a user.
3. Go to **Login** → log in with your username & password → you'll see "Logged in".

---

## Push to GitHub
From the `fullstack-auth/` root:
```bash
git init
git add .
git commit -m "Minimal React + Django auth (register/login)"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

> Replace `<your-username>/<your-repo>` with your repo. Then share the repo link.

---

## Notes
- Uses default Django `User`. The **full name** you enter is split into `first_name` and `last_name`.
- Password validation uses Django's defaults.
- Keep tokens safe; this demo stores them in `localStorage` for simplicity.
