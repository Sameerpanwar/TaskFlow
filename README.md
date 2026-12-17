# TaskFlow – AI-Powered Task & Productivity Management System

## Project Overview

TaskFlow is a full-stack task management application that helps users organize, track, and manage their daily activities. It includes user authentication, task management, task filtering, dashboard statistics, and AI-based task suggestions.

## Tech Stack

**Frontend**
- React.js
- JavaScript
- HTML
- CSS
- React Router DOM

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt

## Features

- User registration and login
- JWT-based authentication
- Create, view, update, and delete tasks
- Set task priority and status
- Add task deadlines and categories
- Search, filter, and sort tasks
- Dashboard with task statistics
- AI-based task descriptions and step suggestions
- Protected routes and user-specific task access
- Responsive user interface

## Project Structure

```text
TaskFlow/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   └── package.json
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js
- MongoDB
- npm

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd TaskFlow
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskflow_db
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| GET | /api/tasks | Get user tasks |
| POST | /api/tasks | Create task |
| PUT | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |
| GET | /api/tasks/search | Search and filter |
| GET | /api/tasks/stats | Get task statistics |
| POST | /api/ai/generate | Generate task suggestions |

Protected endpoints require a valid JWT token.

## AI Functionality

The current version uses a mock AI service to generate task descriptions and step-by-step suggestions based on the task title. It demonstrates the AI suggestion workflow without requiring an external AI API.

## Security

- Password hashing using bcrypt
- JWT-based authentication
- Protected API routes
- User-specific task access
- Environment variables for configuration

## Future Improvements

- Integration with a real AI API
- Task reminder notifications
- Calendar integration
- Advanced productivity analytics

## Developer

Developed as a full-stack software engineering project using React.js, Node.js, Express.js, and MongoDB.


## Screenshots

### Login Page
![Login Page](screenshots/login.png)

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Task Management
![Tasks](screenshots/tasks.png)

### AI Suggestions
![AI Suggestions](screenshots/ai-suggestions.png)
