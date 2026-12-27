
const Task = require("../models/taskModel");

// @desc    Create a new task
// @route   POST /api/tasks
const createTask = async (req, res, next) => {
    try {
        const { title, description, status, priority, dueDate } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                message: "Task title is required"
            });
        }

        if (dueDate && isNaN(Date.parse(dueDate))) {
            return res.status(400).json({
                message: "Please provide a valid due date"
            });
        }

        const task = await Task.create({
            user: req.user._id,
            title,
            description,
            status,
            priority,
            dueDate: dueDate || undefined
        });

        res.status(201).json({
            message: "Task created successfully",
            task
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get all tasks belonging to logged-in user
// @route   GET /api/tasks
const getAllTasks = async (req, res, next) => {
    try {
        const { status, priority, search, sortBy, order } = req.query;

        const filter = {
            user: req.user._id
        };

        if (status) {
            filter.status = status;
        }

        if (priority) {
            filter.priority = priority;
        }

        if (search) {
            filter.title = {
                $regex: search,
                $options: "i"
            };
        }

        const sortField = ["createdAt", "dueDate"].includes(sortBy)
            ? sortBy
            : "createdAt";

        const sortOrder = order === "asc" ? 1 : -1;

        const tasks = await Task.find(filter).sort({
            [sortField]: sortOrder
        });

        res.status(200).json({
            count: tasks.length,
            tasks
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get a single task belonging to logged-in user
// @route   GET /api/tasks/:id
const getTaskById = async (req, res, next) => {
    try {
        const task = await Task.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json(task);
    } catch (error) {
        next(error);
    }
};

// @desc    Update a task belonging to logged-in user
// @route   PATCH /api/tasks/:id
const updateTask = async (req, res, next) => {
    try {
        const { title, dueDate } = req.body;

        if (title !== undefined && !title.trim()) {
            return res.status(400).json({
                message: "Task title cannot be empty"
            });
        }

        if (dueDate && isNaN(Date.parse(dueDate))) {
            return res.status(400).json({
                message: "Please provide a valid due date"
            });
        }

        const task = await Task.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user._id
            },
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task updated successfully",
            task
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete a task belonging to logged-in user
// @route   DELETE /api/tasks/:id
const deleteTask = async (req, res, next) => {
    try {
        const task = await Task.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get task statistics for logged-in user
// @route   GET /api/tasks/stats
const getTaskStats = async (req, res, next) => {
    try {
        const userId = req.user._id;

        const total = await Task.countDocuments({ user: userId });
        const pending = await Task.countDocuments({
            user: userId,
            status: "Pending"
        });
        const inProgress = await Task.countDocuments({
            user: userId,
            status: "In Progress"
        });
        const completed = await Task.countDocuments({
            user: userId,
            status: "Completed"
        });

        res.status(200).json({
            total,
            pending,
            inProgress,
            completed
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask,
    getTaskStats
};
