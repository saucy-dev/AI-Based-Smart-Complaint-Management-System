# AI-Based Smart Complaint Management System

A full-stack web application built using the MERN stack that allows citizens to register complaints which are automatically analyzed by AI to determine priority, department routing, urgency scores, and generate automated responses.

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack](#2-tech-stack)
3. [Project Structure](#3-project-structure)
4. [Features](#4-features)
5. [Installation and Setup](#5-installation-and-setup)
6. [Environment Variables](#6-environment-variables)
7. [Running the Application](#7-running-the-application)
8. [API Endpoints](#8-api-endpoints)
9. [Database Schema](#9-database-schema)
10. [AI Integration](#10-ai-integration)
11. [Authentication and Security](#11-authentication-and-security)
12. [Deployment](#12-deployment)

---

## 1. Project Overview

This system provides an intelligent complaint management platform where:

- Citizens can register civic complaints (water, electricity, roads, etc.)
- AI automatically analyzes each complaint to assign priority, urgency score, and department
- Admins can view dashboards with analytics, manage complaint statuses, and track resolutions
- All complaints are searchable and filterable by location, category, priority, and status

---

## 2. Tech Stack

| Layer              | Technology                                   |
|--------------------|----------------------------------------------|
| Frontend           | React 18, Vite, TailwindCSS, shadcn/ui style |
| Backend            | Node.js, Express.js                          |
| Database           | MongoDB, Mongoose                            |
| Authentication     | JSON Web Tokens (JWT), bcryptjs              |
| AI Integration     | OpenRouter API (free-tier LLM models)        |
| State Management   | React Context API                            |
| Charts             | Recharts                                     |
| Animations         | Framer Motion                                |
| Particle Effects   | OGL (WebGL) via ReactBits                    |
| Icons              | Lucide React                                 |
| HTTP Client        | Axios                                        |
| API Testing        | Postman                                      |
| Deployment         | Render (free tier)                            |

---

## 3. Project Structure

```
ESE_AIFSD/
|
|-- backend/
|   |-- config/
|   |   |-- db.js              # MongoDB connection
|   |   |-- env.js             # Environment variable loader
|   |   |-- seed.js            # Database seeder script
|   |
|   |-- controllers/
|   |   |-- authController.js  # Signup, login, get current user
|   |   |-- complaintController.js  # CRUD, search, filter, stats
|   |   |-- aiController.js    # Standalone AI analysis endpoint
|   |
|   |-- middleware/
|   |   |-- auth.js            # JWT verification and role authorization
|   |   |-- errorHandler.js    # Global error handling middleware
|   |   |-- rateLimiter.js     # Rate limiting (100 requests per 15 min)
|   |   |-- validate.js        # Express-validator middleware runner
|   |
|   |-- models/
|   |   |-- User.js            # User schema (name, email, password, role)
|   |   |-- Complaint.js       # Complaint schema with AI analysis fields
|   |
|   |-- routes/
|   |   |-- authRoutes.js      # /api/auth endpoints
|   |   |-- complaintRoutes.js # /api/complaints endpoints
|   |   |-- aiRoutes.js        # /api/ai endpoints
|   |
|   |-- services/
|   |   |-- aiService.js       # OpenRouter API integration with fallback
|   |
|   |-- utils/
|   |   |-- apiResponse.js     # Standardized API response helper
|   |   |-- asyncHandler.js    # Async error wrapper
|   |
|   |-- validators/
|   |   |-- authValidator.js   # Signup/login validation rules
|   |   |-- complaintValidator.js  # Complaint field validation rules
|   |
|   |-- app.js                 # Express app configuration
|   |-- server.js              # Server entry point
|   |-- .env.example           # Environment variable template
|
|-- frontend/
|   |-- src/
|   |   |-- components/
|   |   |   |-- ui/            # Reusable UI primitives (Button, Input, Card, etc.)
|   |   |   |-- layout/        # Navbar, Sidebar, Layout
|   |   |   |-- common/        # ProtectedRoute, ThemeToggle, EmptyState, Particles
|   |   |   |-- complaints/    # ComplaintForm, ComplaintTable, StatusBadge, AIAnalysisCard
|   |   |   |-- dashboard/     # StatsCards, Charts (Recharts)
|   |   |
|   |   |-- pages/
|   |   |   |-- LoginPage.jsx
|   |   |   |-- SignupPage.jsx
|   |   |   |-- DashboardPage.jsx
|   |   |   |-- ComplaintFormPage.jsx
|   |   |   |-- ComplaintListPage.jsx
|   |   |   |-- ComplaintDetailPage.jsx
|   |   |   |-- NotFoundPage.jsx
|   |   |
|   |   |-- context/           # AuthContext, ThemeContext, ComplaintContext
|   |   |-- services/          # Axios API service layer
|   |   |-- hooks/             # useAuth, useComplaints
|   |   |-- utils/             # Constants, validators
|   |   |-- App.jsx            # Root component with routing
|   |   |-- main.jsx           # Entry point with providers
|   |   |-- index.css          # Global styles and design tokens
|   |
|   |-- vite.config.js
|   |-- tailwind.config.js
|   |-- .env.example
|
|-- postman_collection.json    # Importable Postman collection
|-- package.json               # Root package with dev scripts
|-- .gitignore
```

---

## 4. Features

### User Features
- Register and login with secure authentication
- Submit complaints with title, description, category, and location
- View AI-generated analysis (priority, department, summary, auto-response)
- Track complaint status (Pending, In Progress, Resolved, Rejected)
- Search complaints by location
- Filter complaints by category, priority, and status
- Dark mode and light mode toggle

### Admin Features
- View dashboard with KPI stats cards
- View pie chart (complaints by category) and bar chart (complaints by priority)
- Update complaint status
- Delete complaints
- View all user complaints

### AI Features
- Automatic priority classification (Low, Medium, High, Critical)
- Department routing recommendation
- Urgency score (1 to 10)
- Auto-generated summary
- Automated citizen response message
- Multi-model fallback chain (4 free AI models)
- Local keyword-based fallback when all models are unavailable

---

## 5. Installation and Setup

Prerequisites:
- Node.js (v18 or higher)
- MongoDB Atlas account (free tier)
- OpenRouter account and API key (free)
- Git

Steps:

```bash
# Clone the repository
git clone https://github.com/saucy-dev/AI-Based-Smart-Complaint-Management-System.git
cd AI-Based-Smart-Complaint-Management-System

# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install

# Return to root
cd ..
```

---

## 6. Environment Variables

Create a `.env` file inside the `backend/` directory using the template:

```
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/complaint-management
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
OPENROUTER_API_KEY=your_openrouter_api_key_here
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

For the frontend, create a `.env` file inside `frontend/`:

```
VITE_API_URL=http://localhost:5000/api
```

Note: The VITE_API_URL is only required for production. In development, the Vite proxy handles API routing.

---

## 7. Running the Application

### Seed the Database (creates demo users and sample complaints)

```bash
cd backend
npm run seed
```

This creates:
- Admin user: admin@example.com / admin123
- Regular user: rahul@example.com / user123
- 10 sample complaints with various categories

### Start Development Server (both frontend and backend)

```bash
npm run dev
```

This starts:
- Backend on port 5000
- Frontend on port 5173

### Start Individually

```bash
# Backend only
npm run server

# Frontend only
npm run client
```

---

## 8. API Endpoints

### Authentication

| Method | Endpoint         | Description          | Auth Required |
|--------|------------------|----------------------|---------------|
| POST   | /api/auth/signup  | Register new user    | No            |
| POST   | /api/auth/login   | Login user           | No            |
| GET    | /api/auth/me      | Get current user     | Yes           |

### Complaints

| Method | Endpoint                              | Description              | Auth Required |
|--------|---------------------------------------|--------------------------|---------------|
| POST   | /api/complaints                       | Create complaint + AI    | Yes           |
| GET    | /api/complaints                       | Get all (paginated)      | Yes           |
| GET    | /api/complaints/stats                 | Dashboard statistics     | Yes           |
| GET    | /api/complaints/search?location=      | Search by location       | Yes           |
| GET    | /api/complaints/filter?category=      | Filter complaints        | Yes           |
| GET    | /api/complaints/:id                   | Get single complaint     | Yes           |
| PUT    | /api/complaints/:id                   | Update complaint         | Yes (Admin)   |
| DELETE | /api/complaints/:id                   | Delete complaint         | Yes (Admin)   |

### AI

| Method | Endpoint          | Description              | Auth Required |
|--------|-------------------|--------------------------|---------------|
| POST   | /api/ai/analyze   | Standalone AI analysis   | Yes           |

### Health Check

| Method | Endpoint     | Description      | Auth Required |
|--------|-------------|------------------|---------------|
| GET    | /api/health  | Server status    | No            |

---

## 9. Database Schema

### User Model

| Field     | Type   | Constraints                          |
|-----------|--------|--------------------------------------|
| name      | String | Required, trimmed                    |
| email     | String | Required, unique, lowercase          |
| password  | String | Required, min 6 chars, hashed        |
| role      | String | Enum: user, admin. Default: user     |
| createdAt | Date   | Auto-generated                       |
| updatedAt | Date   | Auto-generated                       |

### Complaint Model

| Field        | Type   | Constraints                                          |
|--------------|--------|------------------------------------------------------|
| name         | String | Required                                             |
| email        | String | Required                                             |
| title        | String | Required                                             |
| description  | String | Required, max 2000 chars                             |
| category     | String | Enum: Water Supply, Electricity, Garbage, Roads, Internet, Public Safety, Other |
| location     | String | Required                                             |
| status       | String | Enum: Pending, In Progress, Resolved, Rejected       |
| priority     | String | Enum: Low, Medium, High, Critical (AI-assigned)      |
| department   | String | AI-recommended department                            |
| aiSummary    | String | AI-generated complaint summary                       |
| autoResponse | String | AI-generated citizen response                        |
| urgencyScore | Number | 1-10 scale (AI-assigned)                             |
| user         | ObjectId | Reference to User model                            |
| createdAt    | Date   | Auto-generated                                       |
| updatedAt    | Date   | Auto-generated                                       |

Indexes: category, status, priority, location (text index), user, createdAt

---

## 10. AI Integration

The system uses the OpenRouter API to access free-tier large language models for complaint analysis.

### Models Used (in fallback order)

1. deepseek/deepseek-v4-flash:free
2. openai/gpt-oss-20b:free
3. google/gemma-4-31b-it:free
4. nvidia/nemotron-nano-9b-v2:free

All models are free to use with no charges. The :free suffix ensures zero cost.

### How It Works

1. User submits a complaint with title, description, category, and location
2. The backend sends a structured prompt to the AI model
3. The AI returns a JSON response with priority, department, summary, auto-response, and urgency score
4. If the primary model fails (rate limit or timeout), the system tries the next model
5. If all models fail, a local keyword-based fallback generates the analysis
6. The analysis is stored alongside the complaint in MongoDB

### Fallback Logic

When all AI models are unavailable:
- Keywords like "emergency", "fire", "flood" set priority to Critical (urgency 9)
- Keywords like "urgent", "leak", "broken" set priority to High (urgency 7)
- Default priority is Medium (urgency 5)
- Department is mapped from the complaint category

---

## 11. Authentication and Security

- Passwords are hashed using bcryptjs with 12 salt rounds
- Authentication uses JSON Web Tokens (JWT) with configurable expiration
- Tokens are sent via Authorization header (Bearer scheme)
- Protected routes use middleware to verify tokens and extract user data
- Role-based access control: admin-only routes for update and delete operations
- Helmet.js for HTTP security headers
- CORS configured for frontend origin only
- Rate limiting: 100 requests per 15-minute window per IP
- Input validation using express-validator on all endpoints
- Environment variables for sensitive configuration

---

## 12. Deployment

The application is deployed on Render (free tier):

- Backend: Deployed as a Web Service
- Frontend: Deployed as a Static Site

### Build Commands

Backend:
- Build Command: npm install
- Start Command: node server.js

Frontend:
- Build Command: npm install && npm run build
- Publish Directory: dist

### Important Notes

- Free tier instances sleep after 15 minutes of inactivity
- First request after sleep takes approximately 30 seconds
- MongoDB Atlas must allow connections from all IPs (0.0.0.0/0)
- The VITE_API_URL environment variable must include /api at the end
- A rewrite rule (/* to /index.html) is required on the frontend for React Router

---

## Demo Credentials

| Role  | Email               | Password |
|-------|---------------------|----------|
| Admin | admin@example.com   | admin123 |
| User  | rahul@example.com   | user123  |

---

## API Testing

A Postman collection is included at the root of the project: postman_collection.json

To use it:
1. Open Postman
2. Click Import
3. Select the postman_collection.json file
4. All endpoints will be available with sample request bodies
5. Run the Login request first to auto-save the auth token

---

## License

This project was developed as part of the End Semester Practical Examination for the AI in Full Stack Development course.
