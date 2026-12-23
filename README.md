# Task Management System API

A RESTful Task Management System API built using Node.js, Express.js, MongoDB and Mongoose.

## Features

- Create a new task
- View all tasks
- View a task by ID
- Update task details
- Delete tasks
- Filter tasks by status and priority
- Search tasks by title
- Sort tasks by creation date or due date
- View task statistics
- Validate task details

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- Postman

## Installation

1. Clone the repository:

   git clone YOUR_GITHUB_REPOSITORY_URL

2. Navigate to the project folder:

   cd task-management-system

3. Install dependencies:

   npm install

4. Create a `.env` file and add:

   PORT=5000
   MONGO_URI=your_mongodb_connection_string

5. Start the development server:

   npm run dev

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Welcome message |
| POST | /api/tasks | Create a task |
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/:id | Get task by ID |
| PATCH | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |
| GET | /api/tasks/stats | Get task statistics |

## Query Parameters

- status: Filter by task status
- priority: Filter by task priority
- search: Search tasks by title
- sortBy: Sort by createdAt or dueDate
- order: asc or desc

## Task Status

- Pending
- In Progress
- Completed

## Task Priority

- Low
- Medium
- High

## Deployment

Live API: https://task-management-system-api-e5b2.onrender.com

## AI Assistance

AI tools were used as learning assistance during development. The code was reviewed and tested as part of the project implementation.