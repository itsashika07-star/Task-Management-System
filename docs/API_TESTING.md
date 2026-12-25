# API Testing Documentation

## Task Management System API

### 1. Introduction
This document describes the API testing procedures for the Task Management System using Postman.

### 2. Base URL
Local:
`http://localhost:5000`

Live:
`https://task-management-system-api-e5b2.onrender.com`

### 3. API Test Cases

| Test Case | Method | Endpoint | Expected Status |
|---|---|---|---|
| Get welcome message | GET | `/` | 200 |
| Create a task | POST | `/api/tasks` | 201 |
| Get all tasks | GET | `/api/tasks` | 200 |
| Get task by ID | GET | `/api/tasks/:id` | 200 |
| Update a task | PATCH | `/api/tasks/:id` | 200 |
| Delete a task | DELETE | `/api/tasks/:id` | 200 |
| Filter by status | GET | `/api/tasks?status=Pending` | 200 |
| Filter by priority | GET | `/api/tasks?priority=High` | 200 |
| Search by title | GET | `/api/tasks?search=meeting` | 200 |
| Get task statistics | GET | `/api/tasks/stats` | 200 |
| Submit empty title | POST | `/api/tasks` | 400 |
| Submit invalid task ID | GET | `/api/tasks/invalid-id` | 400 |

### 4. Validation Testing

The API validates:
- Task title is required.
- Empty task titles are not accepted.
- Status must be Pending, In Progress, or Completed.
- Priority must be Low, Medium, or High.
- Due dates must be valid dates.
- Invalid task IDs are handled appropriately.
- Non-existing tasks return a 404 response.

### 5. Testing Tool
Postman is used to send HTTP requests and verify response status codes and JSON responses.

### 6. Conclusion
The API is tested for CRUD operations, filtering, searching, sorting, statistics, and input validation to ensure the application functions correctly.