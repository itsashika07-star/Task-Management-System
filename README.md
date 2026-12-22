# Task Management System

A RESTful API built using Node.js, Express.js, MongoDB, and Mongoose to manage tasks efficiently.

## Features

- Create new tasks
- View all tasks
- View a task by ID
- Update existing tasks
- Delete tasks
- Filter tasks by status and priority
- Search tasks by title
- Sort tasks by creation date and due date
- View task statistics
- Validate task details
- Handle errors and invalid routes

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- Nodemon
- Postman

## Project Structure

task-management-system/
- config/
  - db.js
- models/
  - taskModel.js
- controllers/
  - taskController.js
- routes/
  - taskRoutes.js
- middleware/
  - errorMiddleware.js
- server.js
- .env
- .env.example
- .gitignore
- package.json
- README.md

## Installation

1. Clone the repository.
2. Install dependencies:

   npm install

3. Create a `.env` file in the project root.

4. Add the following configuration:

   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/task-management-system

5. Start the development server:

   npm run dev

The API will run at:

http://localhost:5000

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Welcome message |
| POST | /api/tasks | Create a task |
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/:id | Get a task by ID |
| PATCH | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |
| GET | /api/tasks/stats | Get task statistics |

## Task Fields

- title: Required string
- description: Optional string
- status: Pending, In Progress, Completed
- priority: Low, Medium, High
- dueDate: Optional date
- createdAt: Automatically generated
- updatedAt: Automatically updated

## Filtering, Searching and Sorting

Examples:

Filter by status:
GET /api/tasks?status=Pending

Filter by priority:
GET /api/tasks?priority=High

Search by title:
GET /api/tasks?search=Project

Sort by creation date:
GET /api/tasks?sortBy=createdAt&order=desc

Sort by due date:
GET /api/tasks?sortBy=dueDate&order=asc

## Task Statistics

GET /api/tasks/stats

Returns the total number of tasks and the count of tasks in each status.

## Error Handling

The API handles invalid task IDs, missing tasks, validation errors, and unknown routes.

## AI Assistance

AI tools were used as learning assistance during development and debugging. The implementation was reviewed and tested during development.