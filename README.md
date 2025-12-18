# Course Selling App

This repository contains a simple course-selling application with a frontend and backend.

- `@fe` => `fe/` (frontend built with Vite + React)
- `@be` => `be/` (backend built with Express + MongoDB)

**Quick Summary**
- Frontend dev server: Vite (run from `@fe`)
- Backend API server: Express (run from `@be`, default port `3000`)
- Frontend expects the backend API base URL `http://localhost:3000/api/v1` (see `@fe/src/api/axiosInstance.js`)

**Requirements**
- Node.js (v16+ recommended)
- npm
- A MongoDB instance (Atlas or local)

**Getting Started**

1. Clone the repo (if not already):
   - `git clone <your-repo-url>`
2. From the project root you can use the shorthand references in this README:
   - `@fe` refers to the `fe/` directory
   - `@be` refers to the `be/` directory

**Run Backend (`@be`)**
- Install dependencies:
  - `cd be && npm install`
- Run in development (auto-restart on changes):
  - `npm run dev`
- Run production:
  - `npm start`

Notes:
- The backend currently connects to MongoDB and listens on port `3000` (see `be/index.js` and `be/db.js`).
- The repo contains hard-coded MongoDB connection strings and JWT secrets (`be/db.js`, `be/index.js`, `be/config.js`). Do not commit real secrets in public repos — see the Security section below.

**Run Frontend (`@fe`)**
- Install dependencies:
  - `cd fe && npm install`
- Start dev server:
  - `npm run dev`
- Build for production:
  - `npm run build`
- Preview production build:
  - `npm run preview`

Vite typically serves the frontend on `http://localhost:5173` by default.

**Running Both (developer workflow)**
- Open two terminals:
  - Terminal 1:
    - `cd be && npm run dev`
  - Terminal 2:
    - `cd fe && npm run dev`
- Or run both with a process manager like `concurrently` (not included by default).

**API (available endpoints)**
All backend endpoints are prefixed with `/api/v1` (see `be/index.js`).

User routes (`@be/routes/user.js`)
- `POST /api/v1/user/signup` — Create user and return JWT
  - Body: `{ email, password, firstname, lastname }`
- `POST /api/v1/user/signin` — Sign in and return JWT
  - Body: `{ email, password }`
- `GET /api/v1/user/purchases` — (placeholder) get user purchases
- `POST /api/v1/user/courses/:courseId` — Purchase course (protected by `userMiddleware`)

Admin routes (`@be/routes/admin.js`)
- `POST /api/v1/admin/signup` — Create admin
  - Body: `{ email, password, firstname, lastname }`
- `POST /api/v1/admin/signin` — Admin sign in (returns token)
  - Body: `{ email, password }`
- `POST /api/v1/admin/course` — Create course (protected by `adminMiddleware`)
  - Body: `{ title, description, imageUrl, price }`
- `GET /api/v1/admin/course/bulk` — Get courses created by admin (incomplete response body)
- `PUT /api/v1/admin/course` — Update a course (protected; expects `courseId` in body)

Course routes (`@be/routes/course.js`)
- `GET /api/v1/course/preview` — Placeholder
- `POST /api/v1/course/purchase` — Placeholder

Notes:
- Some routes and responses are placeholders or partially implemented in the repository. Review the route files in `@be/routes/` for current behavior and to finish logic.

**Frontend / API integration**
- The frontend Axios instance is configured in `@fe/src/api/axiosInstance.js` with `baseURL: "http://localhost:3000/api/v1"`.
- The frontend attaches a token from `localStorage` to request headers as `headers.token`.

**Security & Configuration Recommendations**
- Remove hard-coded credentials and connection strings from `be/` files. Instead:
  - Add an `.env` file (not committed) and use environment variables:
    - Example `.env`:
      ```
      PORT=3000
      MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
      JWT_USER_PASSWORD=your_user_jwt_secret
      JWT_ADMIN_PASSWORD=your_admin_jwt_secret
      ```
  - Update `be/index.js`, `be/db.js`, and `be/config.js` to read from `process.env` (I can help implement this).
- Add `.env.example` to show required variables without secrets.
- Avoid committing production secrets to git; use secret managers for production.

**Development Help / Next Steps**
- If you want, I can:
  - Replace hard-coded Mongo URI and JWT secrets with environment variable usage and add an `.env.example`.
  - Add a `concurrently` dev script at repo root to start both `@fe` and `@be` with a single command.
  - Implement missing route logic and add basic tests.

**License & Contact**
- No license specified. Add `LICENSE` if needed.
- Author: (add your name and contact info)
