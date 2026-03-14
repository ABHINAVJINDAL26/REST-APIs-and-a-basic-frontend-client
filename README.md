# PrimeTrade Backend Developer Intern Assignment

Full-stack submission with secure, versioned REST APIs and a basic frontend client.

## Tech Stack
- Backend: Node.js, Express, MongoDB (Mongoose), JWT, bcryptjs
- Frontend: React (Vite), React Router, Axios
- API Docs: Swagger UI and Postman Collection

## Features Implemented
- User registration and login with password hashing and JWT
- Role-based access control (user/admin)
- Versioned API routes: `/api/v1/*`
- Product CRUD (secondary entity)
- Admin-only endpoint for user listing
- Global error handling and validation
- Security middleware: Helmet, CORS, rate-limit, Mongo sanitize, XSS clean
- Basic frontend UI for auth, protected dashboard, and CRUD

## Project Structure
- `backend` Express API and DB models
- `frontend` React app
- `postman` Postman collection
- `SCALABILITY.md` scalability and deployment note

## Backend Setup
1. Go to `backend`
2. Copy `.env.example` to `.env`
3. Update values (especially `MONGO_URI`, `JWT_SECRET`)
4. Install dependencies: `npm install`
5. Start server: `npm run dev`

Server URL: `http://localhost:5000`

### Backend Endpoints (v1)
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/auth/me` (protected)
- `POST /api/v1/auth/logout` (protected)
- `GET /api/v1/users` (protected, admin only)
- `POST /api/v1/products` (protected)
- `GET /api/v1/products` (protected)
- `GET /api/v1/products/:id` (protected)
- `PATCH /api/v1/products/:id` (protected)
- `DELETE /api/v1/products/:id` (protected)

### API Documentation
- Swagger UI: `http://localhost:5000/api-docs`
- Postman collection: `postman/PrimeTrade-Assignment.postman_collection.json`

## Frontend Setup
1. Go to `frontend`
2. Copy `.env.example` to `.env`
3. Install dependencies: `npm install`
4. Start app: `npm run dev`

Frontend URL: `http://localhost:5173`

## How RBAC Works
- Any authenticated user can create products.
- `user` role can only read/update/delete its own products.
- `admin` role can read/update/delete all products and access `GET /api/v1/users`.

## Submission Checklist
- Backend code and frontend code in this repository
- Working auth + CRUD APIs
- Basic frontend connected to backend APIs
- Swagger docs and Postman collection
- Scalability note in `SCALABILITY.md`
