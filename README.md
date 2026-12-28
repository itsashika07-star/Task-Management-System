# 🚀 TaskFlow – Task Management System

A full-stack Task Management System built using React, Node.js, Express.js, and MongoDB. TaskFlow allows users to securely manage their daily tasks with authentication, task tracking, filtering, and priority management.

## 🌐 Live Demo

**Frontend:** https://taskflow-frontend-riw6.onrender.com

**Backend API:** https://task-management-system-api-e5b2.onrender.com

## ✨ Features

- User Registration and Login
- JWT-based Authentication
- Secure, User-specific Task Management
- Create, View, Update and Delete Tasks
- Task Status Management
- Task Priority Management
- Search Tasks by Title
- Filter Tasks by Status and Priority
- Sort Tasks
- Task Statistics and Progress Overview
- MongoDB Database Integration
- Responsive React Frontend

## 🛠️ Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- React Router

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

**Deployment**
- Render
- MongoDB Atlas
- GitHub

## 📁 Project Structure

```text
Task-Management-System/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── authController.js
│   └── taskController.js
│
├── middleware/
│   ├── authMiddleware.js
│   └── errorMiddleware.js
│
├── models/
│   ├── userModel.js
│   └── taskModel.js
│
├── routes/
│   ├── authRoutes.js
│   └── taskRoutes.js
│
├── frontend/
│   └── src/
│
├── server.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/itsashika07-star/Task-Management-System.git
```

### 2. Navigate to the Project Folder

```bash
cd Task-Management-System
```

### 3. Install Backend Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Never upload your actual `.env` file or secrets to GitHub.

### 5. Start the Backend

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 6. Install Frontend Dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 7. Start the Frontend

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## 🔗 API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login user |

### Task Management

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Get all user tasks |
| POST | `/api/tasks` | Create a new task |
| GET | `/api/tasks/:id` | Get a single task |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/stats` | Get task statistics |

**Note:** Task endpoints require a valid JWT Bearer token.

## 📌 Task Attributes

- Title
- Description
- Status: Pending, In Progress, Completed
- Priority: Low, Medium, High
- Due Date
- Created At
- Updated At

## 🔐 Security

- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected task management routes.
- User-specific task access.
- Environment variables for sensitive configuration.

## 🚀 Deployment

The frontend and backend are deployed using Render. MongoDB Atlas is used for cloud database storage.

## 👩‍💻 Author

**S R Ashika**

GitHub: https://github.com/itsashika07-star

---

⭐ If you find this project useful, feel free to explore the repository!
