# Project Setup Guide

## Task Management System

### 1. Prerequisites
Install the following software before running the project:

- Node.js
- npm
- MongoDB Atlas account
- Visual Studio Code
- Postman

### 2. Clone the Repository

```bash
git clone https://github.com/itsashika07-star/Task-Management-System.git
```

### 3. Navigate to the Project

```bash
cd Task-Management-System
```

### 4. Install Dependencies

```bash
npm install
```

### 5. Configure Environment Variables

Create a `.env` file in the project root and add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your own MongoDB Atlas connection string. Never upload your actual `.env` file to GitHub.

### 6. Run the Application

For development:

```bash
npm run dev
```

For normal execution:

```bash
npm start
```

### 7. Verify the Server

Open:

`http://localhost:5000`

The API should return a welcome message confirming that the server is running.

### 8. Test the API

Use Postman to test the CRUD operations, filtering, searching, sorting, and task statistics endpoints.

### 9. Conclusion

After completing these steps, the Task Management System API will be ready to run locally and test using Postman.