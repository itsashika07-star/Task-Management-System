# Task Management System API

A RESTful Task Management System built using **Node.js, Express.js, MongoDB, and Mongoose**. This project allows users to create, retrieve, update, delete, search, filter, and sort tasks through REST API endpoints.

The application is deployed on Render and uses MongoDB Atlas for database management.

## Project Overview

The Task Management System API provides a structured backend solution for managing daily tasks and tracking their progress.

Each task contains information such as its title, description, status, priority, and due date. The API also provides task statistics to help monitor overall task progress.

## Features

- Create new tasks.
- Retrieve all available tasks.
- Retrieve a specific task using its ID.
- Update existing task details.
- Delete tasks.
- Filter tasks by status.
- Filter tasks by priority.
- Search tasks by title.
- Sort tasks by creation date and due date.
- View task statistics.
- Validate task inputs.
- Handle invalid routes and API errors.
- Store task information in MongoDB.

## Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime environment |
| Express.js | Backend framework |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object data modelling |
| dotenv | Environment variable management |
| Nodemon | Automatic server restart during development |
| Postman | API testing |
| Git & GitHub | Version control and project hosting |
| Render | API deployment |

## Project Structure

```text
task-management-system/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── taskController.js
│
├── middleware/
│   └── errorMiddleware.js
│
├── models/
│   └── taskModel.js
│
├── routes/
│   └── taskRoutes.js
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
├── README.md
└── Task-Management-System.postman_collection.json
```

## Task Data Structure

Each task contains the following fields:

| Field | Data Type | Description |
|---|---|---|
| _id | ObjectId | Automatically generated task ID |
| title | String | Required task title |
| description | String | Optional task description |
| status | String | Pending, In Progress, or Completed |
| priority | String | Low, Medium, or High |
| dueDate | Date | Optional task deadline |
| createdAt | Date | Automatically generated creation date |
| updatedAt | Date | Automatically updated modification date |

**Default values:**
- Status: Pending
- Priority: Medium

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/itsashika07-star/Task-Management-System.git
```

### 2. Navigate to the Project Folder

```bash
cd Task-Management-System
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

Add the following configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace `your_mongodb_connection_string` with your MongoDB connection URI.

**Important:** Never upload your `.env` file or database credentials to GitHub.

### 5. Start the Development Server

```bash
npm run dev
```

To start the application normally:

```bash
npm start
```

The local server will run at:

```text
http://localhost:5000
```

## API Endpoints

**Base URL (Live):**

https://task-management-system-api-e5b2.onrender.com

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check API status |
| POST | `/api/tasks` | Create a new task |
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks/:id` | Retrieve a task by ID |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/stats` | Retrieve task statistics |

## API Usage Examples

### 1. Create a Task

**POST** `/api/tasks`

Request body:

```json
{
  "title": "Complete MCA Project",
  "description": "Finish the Task Management System assignment",
  "status": "Pending",
  "priority": "High",
  "dueDate": "2027-01-15"
}
```

### 2. Retrieve All Tasks

**GET** `/api/tasks`

### 3. Retrieve a Specific Task

**GET** `/api/tasks/:id`

Replace `:id` with the actual MongoDB task ID.

### 4. Update a Task

**PATCH** `/api/tasks/:id`

Request body:

```json
{
  "status": "In Progress",
  "priority": "Medium"
}
```

### 5. Delete a Task

**DELETE** `/api/tasks/:id`

### 6. Filter Tasks by Status

**GET** `/api/tasks?status=Pending`

Available status values:
- Pending
- In Progress
- Completed

### 7. Filter Tasks by Priority

**GET** `/api/tasks?priority=High`

Available priority values:
- Low
- Medium
- High

### 8. Search Tasks by Title

**GET** `/api/tasks?search=Project`

### 9. Sort Tasks by Creation Date

**GET** `/api/tasks?sortBy=createdAt&order=desc`

### 10. Sort Tasks by Due Date

**GET** `/api/tasks?sortBy=dueDate&order=asc`

### 11. Combine Filters

**GET** `/api/tasks?status=Pending&priority=High`

### 12. Retrieve Task Statistics

**GET** `/api/tasks/stats`

The statistics endpoint provides:
- Total number of tasks.
- Number of pending tasks.
- Number of tasks in progress.
- Number of completed tasks.

## Error Handling and Validation

The API includes validation and error-handling mechanisms to ensure reliable operation.

Examples include:

- Task title is required.
- Invalid status values are rejected.
- Invalid priority values are rejected.
- Invalid task IDs are handled.
- Requests to unavailable routes return a 404 response.
- Server errors are handled through centralized error middleware.

### HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | OK – Request successful |
| 201 | Created – Task created successfully |
| 400 | Bad Request – Invalid input |
| 404 | Not Found – Resource or route not found |
| 500 | Internal Server Error |

## API Testing Using Postman

The API endpoints were tested using Postman.

The exported Postman collection is included in this repository:

`Task-Management-System.postman_collection.json`

The collection contains 12 requests covering:

- Task creation.
- Retrieving all tasks.
- Retrieving individual tasks.
- Updating tasks.
- Deleting tasks.
- Task statistics.
- Status filtering.
- Priority filtering.
- Title searching.
- Sorting by creation date.
- Sorting by due date.
- Combined filtering.

The API was tested with successful responses and validation-error scenarios.

## Live Deployment

The backend API is deployed using **Render**.

**Live API URL:**

https://task-management-system-api-e5b2.onrender.com

The application connects to MongoDB Atlas for cloud database storage.

You can test the live API using the base URL and endpoints listed above.

*Note: The Render free service may take some time to respond when waking up after inactivity.*

## Version Control

The project is maintained using Git and GitHub.

**GitHub Repository:**

https://github.com/itsashika07-star/Task-Management-System

## Learning Outcomes

Through this project, the following concepts were implemented and practised:

- Building RESTful APIs using Express.js.
- Connecting Node.js applications with MongoDB.
- Creating database schemas and models using Mongoose.
- Implementing CRUD operations.
- Working with API routes and controllers.
- Implementing query parameters for filtering and searching.
- Handling validation and errors.
- Testing APIs using Postman.
- Deploying a backend application using Render.
- Managing source code using Git and GitHub.

## AI Assistance Acknowledgement

AI tools were used as learning and development assistance during the project for understanding concepts, debugging errors, and improving code structure. The implementation and testing process was reviewed and performed as part of the project development.

## Author

**S R Ashika**

GitHub: https://github.com/itsashika07-star

---

**Project:** Task Management System API  
**Technologies:** Node.js, Express.js, MongoDB, Mongoose