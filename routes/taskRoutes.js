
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

const { protect } = require("../middleware/authMiddleware");

// Protect all task routes
router.use(protect);

// Task routes
router.post("/", createTask);
router.get("/", getAllTasks);

// Keep stats before /:id
router.get("/stats", getTaskStats);

router.get("/:id", getTaskById);
router.patch("/:id", updateTask);
router.delete("/:id", deleteTask);

module.exports = router;
