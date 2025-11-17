# SkillShare - Fullstack (Frontend + Backend) Scaffold (Updated)

This archive contains:
- **frontend/** — React + Vite + Tailwind frontend (JavaScript).
- **backend/** — Node.js + Express backend with PostgreSQL (pg) usage, Cloudinary upload, credit transactions and admin route.
- **migrations/** — SQL migrations to create tables

## Quickstart (development)

### 1) Environment
Copy `.env.example` in `backend/` to `backend/.env` and fill:
```
DATABASE_URL=postgres://user:pass@host:5432/skillshare_db
ADMIN_SECRET=your_admin_secret_here
ADMIN_JWT_SECRET=your_admin_jwt_secret_here
JWT_SECRET=your_user_jwt_secret_here
PORT=4000

# Cloudinary (for video storage)
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
```

### 2) Install dependencies
Backend:
```
cd backend
npm install
```
Frontend:
```
cd frontend
npm install
```

### 3) Run migrations
You can run migrations using the included Node script (it uses DATABASE_URL):
```
cd backend
node migrate.js
```
This reads `../migrations/schema.sql` and executes it against your PostgreSQL.

### 4) Start dev servers
Backend:
```
npm run dev
```
Frontend (in separate terminal):
```
cd frontend
npm run dev
```

### 5) Uploads and credits
The upload route now uses Cloudinary. Uploaded video duration is read from Cloudinary's resource metadata and credits are awarded if duration >= 300 seconds (5 minutes).

## Security & production notes
- Replace placeholder JWT secrets with secure random strings.
- For admin access, `POST /api/admin/login` accepts the ADMIN_SECRET and returns a signed admin JWT (use `ADMIN_JWT_SECRET`).
- Use HTTPS in production; enable proper CORS policy.
- Validate and sanitize user inputs (express-validator used on key routes).
- Implement strong auth provider (Replit Auth, Auth0, Supabase Auth). The backend supports JWT tokens; you may accept Replit Auth tokens and validate them server-side.

