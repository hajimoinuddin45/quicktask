# QuickTask – MERN + Python Analytics Application

## Project Overview
QuickTask is a full-stack personal task management application built using the MERN stack with a separate Python FastAPI analytics microservice.  
It allows users to securely manage daily tasks and view productivity insights through an analytics dashboard.

This project demonstrates full-stack development, REST API design, authentication, microservices integration, and frontend-backend communication.

---

## Technology Stack

### Frontend
- React (Vite)
- React Hooks
- Axios
- React Router DOM

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication

### Analytics Service
- Python
- FastAPI
- PyMongo

---

## Features

### Authentication
- User registration
- Secure login using JWT
- Protected API routes

### Task Management
- Create, view, update, and delete tasks
- Task priority and status management
- User-specific task isolation

### Dashboard & Analytics
- Total task count
- Completed vs pending tasks
- Completion rate
- Analytics calculated via Python microservice

### Architecture
- MERN backend for core functionality
- Separate FastAPI analytics microservice
- RESTful APIs
- Secure token-based authentication

---

quicktask/
├── frontend/ # React frontend
├── backend/ # Node.js + Express backend
├── analytics/ # Python FastAPI analytics service
├── README.md
└── .gitignore


---

## Setup Instructions

### Prerequisites
- Node.js (v18+ recommended)
- Python 3.9+
- MongoDB (local or Atlas)

---

### Backend Setup

```bash
cd backend
npm install
npm run dev
Create .env inside backend/:

MONGO_URI=your_mongodb_connection_string
JWT_SECRET=supersecretkey


Backend runs on:

http://localhost:5000

Frontend Setup
cd frontend
npm install
npm run dev


Frontend runs on:

http://localhost:5173

Analytics Service Setup
cd analytics
pip install -r requirements.txt
uvicorn main:app --reload --port 8000


Analytics service runs on:

http://localhost:8000


Swagger Docs:

http://localhost:8000/docs

API Endpoints
Authentication

POST /api/auth/register

POST /api/auth/login

Tasks

GET /api/tasks

POST /api/tasks

PUT /api/tasks/:id

PATCH /api/tasks/:id/status

DELETE /api/tasks/:id

Analytics

GET /analytics/user-stats/{userId}

GET /analytics/productivity/{userId}
Dashboard

Displays analytics fetched from Python FastAPI service

Shows total, completed, pending tasks, and completion rate

Demonstrates microservice-based architecture

Notes & Assumptions

This project was built incrementally without using boilerplate templates

JWT token is stored in localStorage

Analytics service accesses the same MongoDB as backend

User ID is passed to analytics endpoints for aggregation


Author

Haji Moinuddin

Submission

This project was created as part of the LeadMasters AI – MERN + Python Backend Developer Technical Assessment.


---

## Project Structure

