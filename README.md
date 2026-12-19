# JobTrack

A full-stack MERN job application tracker for managing your job search in one clean workspace.

## 1. Project Overview

JobTrack helps candidates record, update, filter, and monitor job applications across hiring stages with user authentication and a live statistics dashboard.

## 2. Problem Statement

Job seekers often track applications across spreadsheets, emails, and bookmarks, making it difficult to know where each application stands or analyze pipeline progress. JobTrack centralizes application tracking with per-user isolation and status analytics.

## 3. Features

- User registration and login with JWT authentication
- Protected backend APIs and frontend routes
- Create, read, update, and delete (CRUD) job applications
- Status tracking: `Applied`, `Assessment`, `Interview`, `Selected`, `Rejected`
- Search by company or role (with regex-escaped queries)
- Filter by application status and pagination
- Dashboard with live MongoDB counts, status distribution bar chart, and recent applications
- Loading, empty, and error states across views
- Global `401` handling for expired/invalid tokens

## 4. Tech Stack

- **Frontend:** React 18, Vite 6, Tailwind CSS 4, React Router 6, Axios
- **Backend:** Node.js, Express 4, express-validator, bcryptjs, jsonwebtoken, cors, dotenv
- **Database:** MongoDB, Mongoose 8

## 5. Architecture

Clean MVC backend separating configuration, Mongoose models, controllers, routes, and middleware. The React frontend communicates with the Express REST API via a centralized Axios client (`src/api/client.js`) that attaches the JWT bearer token and handles `401` session expiration.

```
React Client (Vite + Tailwind)
        │  Axios + Bearer JWT
        ▼
Express API (MVC)
  ├── Routes & Validation (express-validator)
  ├── Middleware (authMiddleware, validate)
  └── Controllers ──► Mongoose Models ──► MongoDB
```

## 6. Folder Structure

```text
JobTrack/
├── README.md
├── client/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── index.css
│       ├── main.jsx
│       ├── api/
│       │   └── client.js
│       ├── context/
│       │   └── AuthContext.jsx
│       ├── components/
│       │   ├── ApplicationCard.jsx
│       │   ├── ApplicationForm.jsx
│       │   ├── Filter.jsx
│       │   ├── Navbar.jsx
│       │   ├── SearchBar.jsx
│       │   ├── Sidebar.jsx
│       │   └── StatusBadge.jsx
│       └── pages/
│           ├── Applications.jsx
│           ├── Dashboard.jsx
│           ├── Login.jsx
│           └── Register.jsx
└── server/
    ├── .env.example
    ├── .gitignore
    ├── package.json
    └── src/
        ├── server.js
        ├── config/
        │   └── db.js
        ├── controllers/
        │   ├── applicationController.js
        │   └── authController.js
        ├── middleware/
        │   ├── authMiddleware.js
        │   ├── index.js
        │   └── validate.js
        ├── models/
        │   ├── Application.js   (unused placeholder, safe to delete)
        │   ├── JobApplication.js
        │   └── User.js
        └── routes/
            ├── applicationRoutes.js
            └── authRoutes.js
```

## 7. Installation Steps

Prerequisites: Node.js (v18+ recommended) and a running MongoDB instance.

```bash
# 1. Install backend dependencies
cd JobTrack/server
npm install

# 2. Install frontend dependencies
cd ../client
npm install
```

## 8. Environment Variables

Create `JobTrack/server/.env` based on `JobTrack/server/.env.example`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/jobtrack
JWT_SECRET=replace_with_a_strong_secret
```

Optional frontend variable (`JobTrack/client/.env`):

```env
VITE_API_URL=http://localhost:5000/api
```

## 9. Run Instructions

```bash
# Terminal 1 - Backend
cd JobTrack/server
npm run dev

# Terminal 2 - Frontend
cd JobTrack/client
npm run dev
```

Verify the backend health endpoint:

```bash
GET http://localhost:5000/api/health
```

## 10. API Endpoints

### Health
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/api/health` | Public | Server health status |

### Authentication
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/api/auth/register` | Public | Register user and return JWT |
| `POST` | `/api/auth/login` | Public | Authenticate user and return JWT |
| `GET` | `/api/auth/me` | Bearer | Get current authenticated user |

### Job Applications
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/api/applications/stats` | Bearer | Total and per-status counts |
| `POST` | `/api/applications` | Bearer | Create a new application |
| `GET` | `/api/applications` | Bearer | List with `search`, `status`, `page`, `limit` |
| `GET` | `/api/applications/:id` | Bearer | Get single application by ID |
| `PUT` | `/api/applications/:id` | Bearer | Update application fields |
| `DELETE` | `/api/applications/:id` | Bearer | Delete application |

## 11. Testing Details

- A static code audit was completed covering auth flows, authorization scoping, CRUD validation, search regex escaping (bug fixed in `applicationController.js`), dashboard stats aggregation, and error/empty states.
- **Note:** Automated tests, `npm install`, `vite build`, and live endpoint verification were **not** executed during scaffolding because shell execution (`powershell`) was unavailable in the assistant environment. Run both servers locally to verify all endpoints and UI workflows.

## 12. Screenshots

Screenshots have not been captured yet. Add images after running the app locally:

- _Login & Register pages_
- _Dashboard overview & status distribution chart_
- _Applications list, search, filter, and form_

## 13. Code0 AI Usage

AI assistance was used iteratively to:
- Scaffold the minimal `JobTrack/` client and server structure
- Implement Mongoose models (`User`, `JobApplication`), JWT auth MVC layers, and protected CRUD/stats endpoints
- Build reusable React + Tailwind components and pages wired to Axios
- Perform a static code audit (fixing unescaped regex search input) and draft this `README.md`
