
const express = require("express");

const router = express.Router();

const {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask,
    getTaskStats
} = require("../controllers/taskController");

// Create a new task
router.post("/", createTask);

// Get task statistics
router.get("/stats", getTaskStats);

// Get all tasks with filters and sorting
router.get("/", getAllTasks);

// Get a single task by ID
router.get("/:id", getTaskById);

// Update a task
router.patch("/:id", updateTask);

// Delete a task
router.delete("/:id", deleteTask);

module.exports = router;
