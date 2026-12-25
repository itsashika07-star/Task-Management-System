# Deployment Documentation

## Task Management System API

### 1. Introduction
The Task Management System API is deployed using Render, with MongoDB Atlas providing cloud database storage.

### 2. Deployment Platform
- Hosting platform: Render
- Database platform: MongoDB Atlas
- Source code: GitHub

### 3. Live API URL
https://task-management-system-api-e5b2.onrender.com

### 4. Deployment Configuration

**Build Command**
`npm install`

**Start Command**
`npm run start`

### 5. Environment Variables
The following environment variable is configured in the Render dashboard:

- `MONGO_URI` – MongoDB Atlas connection string.

Sensitive environment variables are stored securely in the hosting platform and are not committed to GitHub.

### 6. Deployment Workflow
1. Push project changes to the GitHub main branch.
2. Render detects the updated repository.
3. Render installs the project dependencies.
4. Render starts the Node.js application.
5. The application connects to MongoDB Atlas.

### 7. Deployment Verification
Open the live API URL in a browser to verify that the server is running.

The API should return a welcome message confirming successful server operation.

### 8. Conclusion
The application is hosted on Render and connected to MongoDB Atlas, making the REST API accessible through its live URL.